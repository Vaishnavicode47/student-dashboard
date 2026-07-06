import { motion } from 'framer-motion'
import { Eye, Mail } from 'lucide-react'
import toast from 'react-hot-toast'
import ProgressRing from '../ui/ProgressRing'
import StatusBadge from './StatusBadge'
import Badge from '../ui/Badge'
import EmptyState from '../ui/EmptyState'

export default function StudentGrid({ students }) {
  if (students.length === 0) {
    return <EmptyState title="No students found" description="Try adjusting your search or filters." />
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {students.map((s, i) => (
        <motion.div
          key={s.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.03 }}
          whileHover={{ y: -4 }}
          className="card flex flex-col items-center p-5 text-center"
        >
          <ProgressRing value={s.attendance} size={72} strokeWidth={5} color="#2563EB" label={<img src={s.avatar} className="h-14 w-14 rounded-full object-cover" alt={s.name} />} />
          <p className="font-display mt-3 font-semibold text-ink-900 dark:text-white">{s.name}</p>
          <p className="font-mono text-xs text-ink-400">{s.id}</p>
          <p className="mt-1 text-xs text-ink-500">{s.department} · Sem {s.semester}</p>

          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            {s.skills.map((skill) => (
              <Badge key={skill} variant="neutral">{skill}</Badge>
            ))}
          </div>

          <div className="mt-3 flex w-full items-center justify-between rounded-xl bg-ink-100 px-3 py-2 text-xs dark:bg-white/5">
            <span className="text-ink-500">CGPA <span className="font-semibold text-ink-900 dark:text-white">{s.cgpa}</span></span>
            <StatusBadge status={s.status} />
          </div>

          <div className="mt-3 flex w-full gap-2">
            <button onClick={() => toast(`Viewing ${s.name}`)} className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-ink-100 py-1.5 text-xs font-medium text-ink-700 hover:border-primary/40 hover:text-primary dark:border-white/10 dark:text-ink-300">
              <Eye className="h-3.5 w-3.5" /> View
            </button>
            <button onClick={() => toast(`Email sent to ${s.name}`)} className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-ink-100 py-1.5 text-xs font-medium text-ink-700 hover:border-primary/40 hover:text-primary dark:border-white/10 dark:text-ink-300">
              <Mail className="h-3.5 w-3.5" /> Email
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
