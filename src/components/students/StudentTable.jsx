import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpDown, Eye, Pencil, Trash2, Download, Mail, ChevronLeft, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'
import StatusBadge from './StatusBadge'
import ProgressRing from '../ui/ProgressRing'
import EmptyState from '../ui/EmptyState'

const PAGE_SIZE = 8

const COLUMNS = [
  { key: 'name', label: 'Name' },
  { key: 'department', label: 'Department' },
  { key: 'semester', label: 'Semester' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'attendance', label: 'Attendance' },
  { key: 'cgpa', label: 'CGPA' },
  { key: 'status', label: 'Status' },
]

export default function StudentTable({ students }) {
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')
  const [page, setPage] = useState(1)

  const sorted = useMemo(() => {
    if (!sortKey) return students
    return [...students].sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      if (typeof av === 'number') return sortDir === 'asc' ? av - bv : bv - av
      return sortDir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
    })
  }, [students, sortKey, sortDir])

  const totalPages = Math.max(Math.ceil(sorted.length / PAGE_SIZE), 1)
  const pageItems = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function toggleSort(key) {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  if (students.length === 0) {
    return <EmptyState title="No students found" description="Try adjusting your search or filters." />
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="sticky top-0 z-10 bg-ink-100/70 backdrop-blur dark:bg-white/5">
            <tr>
              <th className="px-4 py-3 font-medium text-ink-500">Avatar</th>
              <th className="px-4 py-3 font-medium text-ink-500">Student ID</th>
              {COLUMNS.map((col) => (
                <th key={col.key} className="px-4 py-3 font-medium text-ink-500">
                  <button onClick={() => toggleSort(col.key)} className="flex items-center gap-1 hover:text-ink-900 dark:hover:text-white">
                    {col.label} <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
              ))}
              <th className="px-4 py-3 font-medium text-ink-500">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.map((s, i) => (
              <motion.tr
                key={s.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.02 }}
                className="border-t border-ink-100 hover:bg-ink-100/40 dark:border-white/10 dark:hover:bg-white/5"
              >
                <td className="px-4 py-3"><img src={s.avatar} alt={s.name} className="h-9 w-9 rounded-full object-cover" /></td>
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink-500">{s.id}</td>
                <td className="whitespace-nowrap px-4 py-3 font-medium text-ink-900 dark:text-white">{s.name}</td>
                <td className="whitespace-nowrap px-4 py-3 text-ink-500">{s.department}</td>
                <td className="px-4 py-3 text-ink-500">{s.semester}</td>
                <td className="whitespace-nowrap px-4 py-3 text-ink-500">{s.email}</td>
                <td className="whitespace-nowrap px-4 py-3 text-ink-500">{s.phone}</td>
                <td className="px-4 py-3"><ProgressRing value={s.attendance} size={40} strokeWidth={4} color="#10B981" /></td>
                <td className="px-4 py-3 font-semibold text-ink-900 dark:text-white">{s.cgpa}</td>
                <td className="whitespace-nowrap px-4 py-3"><StatusBadge status={s.status} /></td>
                <td className="whitespace-nowrap px-4 py-3">
                  <div className="flex items-center gap-1 text-ink-400">
                    <button onClick={() => toast(`Viewing ${s.name}`)} className="rounded-lg p-1.5 hover:bg-primary/10 hover:text-primary"><Eye className="h-4 w-4" /></button>
                    <button onClick={() => toast(`Editing ${s.name}`)} className="rounded-lg p-1.5 hover:bg-warning/10 hover:text-warning"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => toast(`Downloaded ID for ${s.name}`)} className="rounded-lg p-1.5 hover:bg-secondary/10 hover:text-secondary"><Download className="h-4 w-4" /></button>
                    <button onClick={() => toast(`Email sent to ${s.name}`)} className="rounded-lg p-1.5 hover:bg-primary/10 hover:text-primary"><Mail className="h-4 w-4" /></button>
                    <button onClick={() => toast.error(`${s.name} removed`)} className="rounded-lg p-1.5 hover:bg-danger/10 hover:text-danger"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-ink-100 px-4 py-3 text-xs text-ink-500 dark:border-white/10">
        <span>Showing {(page - 1) * PAGE_SIZE + 1}-{Math.min(page * PAGE_SIZE, sorted.length)} of {sorted.length}</span>
        <div className="flex items-center gap-1">
          <button disabled={page === 1} onClick={() => setPage((p) => p - 1)} className="rounded-lg p-1.5 hover:bg-ink-100 disabled:opacity-30 dark:hover:bg-white/5">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="px-2 font-medium text-ink-700 dark:text-ink-300">{page} / {totalPages}</span>
          <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)} className="rounded-lg p-1.5 hover:bg-ink-100 disabled:opacity-30 dark:hover:bg-white/5">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
