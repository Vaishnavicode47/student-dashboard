import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Pin, Archive, Trash2, BellRing } from 'lucide-react'
import toast from 'react-hot-toast'
import { useFetch } from '../hooks/useFetch'
import { fetchNotifications } from '../services/apiService'
import SkeletonBlock from '../components/ui/SkeletonBlock'
import Badge from '../components/ui/Badge'
import EmptyState from '../components/ui/EmptyState'
import { cn } from '../utils/cn'

const CATEGORIES = ['All', 'Academic', 'Placement', 'Exam', 'Fees', 'Events', 'Announcements', 'System']

const PRIORITY_VARIANT = { high: 'danger', medium: 'warning', low: 'neutral' }

export default function Notifications() {
  const { data, loading } = useFetch(fetchNotifications, [])
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [items, setItems] = useState(null)

  const list = items ?? data?.notifications ?? []

  const filtered = useMemo(() => {
    return list.filter((n) => {
      const matchesCategory = category === 'All' || n.category === category
      const matchesQuery = n.title.toLowerCase().includes(query.toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [list, category, query])

  function updateItem(id, patch) {
    setItems((prev) => (prev ?? data.notifications).map((n) => (n.id === id ? { ...n, ...patch } : n)))
  }

  function removeItem(id) {
    setItems((prev) => (prev ?? data.notifications).filter((n) => n.id !== id))
    toast.success('Notification deleted')
  }

  if (loading || !data) {
    return <SkeletonBlock count={6} height={80} borderRadius={16} />
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl font-bold text-ink-900 dark:text-white">Notification Center</h1>
        <p className="text-sm text-ink-500">{filtered.length} notifications</p>
      </div>

      <div className="card flex flex-col gap-3 p-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2 rounded-xl border border-ink-100 px-3 py-2 dark:border-white/10">
          <Search className="h-4 w-4 text-ink-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search notifications…" className="w-full bg-transparent text-sm focus:outline-none dark:text-white" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn('rounded-full px-3 py-1.5 text-xs font-medium transition-colors', category === c ? 'bg-primary text-white' : 'bg-ink-100 text-ink-600 hover:bg-ink-200 dark:bg-white/5 dark:text-ink-300')}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={BellRing} title="You're all caught up" description="No notifications match your filters." />
      ) : (
        <div className="space-y-3">
          {filtered.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className={cn('card flex items-start justify-between gap-3 p-4', !n.read && 'border-l-4 border-l-primary')}
            >
              <div className="flex items-start gap-3">
                <span className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', n.read ? 'bg-transparent' : 'bg-primary')} />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-ink-900 dark:text-white">{n.title}</p>
                    <Badge variant="neutral">{n.category}</Badge>
                    <Badge variant={PRIORITY_VARIANT[n.priority]}>{n.priority}</Badge>
                    {n.pinned && <Badge variant="primary">Pinned</Badge>}
                  </div>
                  <p className="mt-1 text-sm text-ink-500">{n.message}</p>
                  <p className="mt-1 text-xs text-ink-400">{n.time}</p>
                </div>
              </div>
              <div className="flex shrink-0 gap-1">
                <button onClick={() => updateItem(n.id, { pinned: !n.pinned })} className={cn('rounded-lg p-2 hover:bg-primary/10 hover:text-primary', n.pinned ? 'text-primary' : 'text-ink-400')}>
                  <Pin className="h-4 w-4" />
                </button>
                <button onClick={() => { updateItem(n.id, { read: true }); toast.success('Archived') }} className="rounded-lg p-2 text-ink-400 hover:bg-ink-100 dark:hover:bg-white/5">
                  <Archive className="h-4 w-4" />
                </button>
                <button onClick={() => removeItem(n.id)} className="rounded-lg p-2 text-ink-400 hover:bg-danger/10 hover:text-danger">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
