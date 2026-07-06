import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, MapPin, User2, Timer } from 'lucide-react'
import { format } from 'date-fns'
import Badge from '../ui/Badge'

function getCountdownParts(target) {
  const diff = Math.max(new Date(target).getTime() - Date.now(), 0)
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds }
}

function CountdownUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-display w-8 text-center text-lg font-bold text-primary tabular-nums">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-[10px] uppercase tracking-wide text-ink-400">{label}</span>
    </div>
  )
}

export default function ExamCountdownCard({ exam, index = 0 }) {
  const [parts, setParts] = useState(() => getCountdownParts(exam.date))

  useEffect(() => {
    const id = setInterval(() => setParts(getCountdownParts(exam.date)), 1000)
    return () => clearInterval(id)
  }, [exam.date])

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ y: -3 }}
      className="card min-w-[260px] shrink-0 p-4"
    >
      <div className="flex items-start justify-between">
        <Badge variant="secondary">{exam.type}</Badge>
        <Timer className="h-4 w-4 text-ink-400" />
      </div>
      <p className="font-display mt-3 font-semibold text-ink-900 dark:text-white">{exam.subject}</p>
      <p className="mt-1 flex items-center gap-1 text-xs text-ink-500"><User2 className="h-3 w-3" /> {exam.faculty}</p>
      <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-500"><MapPin className="h-3 w-3" /> {exam.hall} · {exam.duration}</p>
      <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-500"><Clock className="h-3 w-3" /> {format(new Date(exam.date), 'EEE, MMM d · hh:mm a')}</p>

      <div className="mt-3 flex justify-between gap-1 rounded-xl bg-ink-100 py-2.5 dark:bg-white/5">
        <CountdownUnit value={parts.days} label="Days" />
        <CountdownUnit value={parts.hours} label="Hrs" />
        <CountdownUnit value={parts.minutes} label="Min" />
        <CountdownUnit value={parts.seconds} label="Sec" />
      </div>
    </motion.div>
  )
}
