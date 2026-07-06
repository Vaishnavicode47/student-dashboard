import { motion } from 'framer-motion'
import { MapPin, User2 } from 'lucide-react'
import Badge from '../ui/Badge'
import { cn } from '../../utils/cn'

const STATUS_CONFIG = {
  completed: { variant: 'neutral', label: 'Completed' },
  live: { variant: 'success', label: 'Live now' },
  upcoming: { variant: 'primary', label: 'Upcoming' },
}

export default function ScheduleTimeline({ items = [] }) {
  return (
    <div className="card p-5">
      <h3 className="font-display mb-4 font-semibold text-ink-900 dark:text-white">Today's Schedule</h3>
      <div className="relative space-y-5 pl-4">
        <div className="absolute bottom-2 left-[7px] top-2 w-px bg-ink-100 dark:bg-white/10" />
        {items.map((item, i) => {
          const status = STATUS_CONFIG[item.status] ?? STATUS_CONFIG.upcoming
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="relative flex items-start gap-3"
            >
              <span
                className={cn(
                  'absolute -left-4 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-[#111927]',
                  item.status === 'live' ? 'bg-success' : item.status === 'completed' ? 'bg-ink-300' : 'bg-primary'
                )}
              >
                {item.status === 'live' && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-success/60" />
                )}
              </span>

              <div className="flex-1 rounded-xl border border-ink-100 p-3 dark:border-white/10">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-ink-900 dark:text-white">{item.subject}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-500">
                      <User2 className="h-3 w-3" /> {item.faculty}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-500">
                      <MapPin className="h-3 w-3" /> {item.room}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-ink-700 dark:text-ink-300">{item.time}</p>
                    <Badge variant={status.variant} className="mt-1.5">{status.label}</Badge>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
