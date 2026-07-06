import { motion } from 'framer-motion'
import { FileCheck2, CalendarCheck2, GraduationCap, BookOpen, Award } from 'lucide-react'

const ICON_MAP = {
  assignment: { icon: FileCheck2, color: 'text-primary bg-primary/10' },
  attendance: { icon: CalendarCheck2, color: 'text-success bg-success/10' },
  marks: { icon: GraduationCap, color: 'text-warning bg-warning/10' },
  course: { icon: BookOpen, color: 'text-secondary bg-secondary/10' },
  certificate: { icon: Award, color: 'text-danger bg-danger/10' },
}

export default function ActivityTimeline({ items = [] }) {
  return (
    <div className="card p-5">
      <h3 className="font-display mb-4 font-semibold text-ink-900 dark:text-white">Recent Activity</h3>
      <div className="relative space-y-4 pl-4">
        <div className="absolute bottom-2 left-[7px] top-2 w-px bg-ink-100 dark:bg-white/10" />
        {items.map((item, i) => {
          const config = ICON_MAP[item.type] ?? ICON_MAP.assignment
          const Icon = config.icon
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="relative flex items-start gap-3"
            >
              <span className={`absolute -left-4 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-white dark:border-[#111927] ${config.color.split(' ')[1]}`} />
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${config.color}`}>
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm text-ink-700 dark:text-ink-300">{item.text}</p>
                <p className="text-xs text-ink-400">{item.time}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
