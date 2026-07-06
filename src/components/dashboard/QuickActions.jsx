import { motion } from 'framer-motion'
import { UserPlus, Download, CalendarCheck2, BookPlus, Send, BarChart2 } from 'lucide-react'
import toast from 'react-hot-toast'

const ACTIONS = [
  { label: 'Add Student', icon: UserPlus, color: 'primary' },
  { label: 'Download Report', icon: Download, color: 'secondary' },
  { label: 'Mark Attendance', icon: CalendarCheck2, color: 'success' },
  { label: 'Add Course', icon: BookPlus, color: 'warning' },
  { label: 'Send Notification', icon: Send, color: 'danger' },
  { label: 'View Results', icon: BarChart2, color: 'primary' },
]

const COLOR_MAP = {
  primary: 'text-primary bg-primary/10',
  secondary: 'text-secondary bg-secondary/10',
  success: 'text-success bg-success/10',
  warning: 'text-warning bg-warning/10',
  danger: 'text-danger bg-danger/10',
}

export default function QuickActions() {
  return (
    <div className="card p-5">
      <h3 className="font-display mb-4 font-semibold text-ink-900 dark:text-white">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {ACTIONS.map((action, i) => (
          <motion.button
            key={action.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => toast.success(`${action.label} — action triggered`)}
            className="flex flex-col items-center justify-center gap-2 rounded-xl border border-ink-100 p-4 text-center transition-colors hover:border-transparent hover:shadow-md dark:border-white/10"
          >
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${COLOR_MAP[action.color]}`}>
              <action.icon className="h-5 w-5" />
            </span>
            <span className="text-xs font-medium text-ink-700 dark:text-ink-300">{action.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
