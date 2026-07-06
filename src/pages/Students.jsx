import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, Download, RefreshCcw, UserPlus, LayoutGrid, List } from 'lucide-react'
import toast from 'react-hot-toast'
import { useFetch } from '../hooks/useFetch'
import { fetchStudents } from '../services/apiService'
import SkeletonBlock from '../components/ui/SkeletonBlock'
import StudentTable from '../components/students/StudentTable'
import StudentGrid from '../components/students/StudentGrid'
import { cn } from '../utils/cn'

const DEPARTMENTS = ['All', 'Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Information Tech']

export default function Students() {
  const { data, loading, refetch } = useFetch(fetchStudents, [])
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('All')
  const [view, setView] = useState('table')

  const filtered = useMemo(() => {
    if (!data) return []
    return data.students.filter((s) => {
      const matchesQuery =
        s.name.toLowerCase().includes(query.toLowerCase()) || s.id.toLowerCase().includes(query.toLowerCase())
      const matchesDept = department === 'All' || s.department === department
      return matchesQuery && matchesDept
    })
  }, [data, query, department])

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-ink-900 dark:text-white">Students</h1>
          <p className="text-sm text-ink-500">{data ? `${filtered.length} of ${data.total} students` : 'Loading directory…'}</p>
        </div>
        <button
          onClick={() => toast.success('New student form opened')}
          className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/30 hover:bg-primary-dark"
        >
          <UserPlus className="h-4 w-4" /> Add Student
        </button>
      </div>

      <div className="card flex flex-col gap-3 p-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2 rounded-xl border border-ink-100 px-3 py-2 dark:border-white/10">
          <Search className="h-4 w-4 text-ink-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or ID…"
            className="w-full bg-transparent text-sm focus:outline-none dark:text-white"
          />
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-ink-100 px-3 py-2 dark:border-white/10">
          <SlidersHorizontal className="h-4 w-4 text-ink-400" />
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="bg-transparent text-sm focus:outline-none dark:text-white"
          >
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div className="flex items-center gap-1.5">
          <button onClick={() => toast.success('Exported to CSV')} className="flex items-center gap-1.5 rounded-xl border border-ink-100 px-3 py-2 text-sm font-medium text-ink-700 hover:border-primary/40 hover:text-primary dark:border-white/10 dark:text-ink-300">
            <Download className="h-4 w-4" /> Export
          </button>
          <button onClick={refetch} className="rounded-xl border border-ink-100 p-2.5 text-ink-500 hover:border-primary/40 hover:text-primary dark:border-white/10">
            <RefreshCcw className="h-4 w-4" />
          </button>
          <div className="flex rounded-xl border border-ink-100 p-0.5 dark:border-white/10">
            <button onClick={() => setView('table')} className={cn('rounded-lg p-2', view === 'table' ? 'bg-primary/10 text-primary' : 'text-ink-400')}>
              <List className="h-4 w-4" />
            </button>
            <button onClick={() => setView('grid')} className={cn('rounded-lg p-2', view === 'grid' ? 'bg-primary/10 text-primary' : 'text-ink-400')}>
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {loading || !data ? (
        <SkeletonBlock count={8} height={52} borderRadius={12} />
      ) : (
        <motion.div key={view} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {view === 'table' ? <StudentTable students={filtered} /> : <StudentGrid students={filtered} />}
        </motion.div>
      )}
    </div>
  )
}
