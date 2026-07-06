import { useMemo } from 'react'
import { format, parseISO, getDay } from 'date-fns'
import { cn } from '../../utils/cn'

const STATUS_COLOR = {
  present: 'bg-success',
  absent: 'bg-danger',
  leave: 'bg-warning',
  holiday: 'bg-ink-100 dark:bg-white/5',
}

export default function Heatmap({ days = [] }) {
  const weeks = useMemo(() => {
    const result = []
    let currentWeek = new Array(getDay(parseISO(days[0]?.date ?? new Date().toISOString()))).fill(null)
    days.forEach((d) => {
      currentWeek.push(d)
      if (currentWeek.length === 7) {
        result.push(currentWeek)
        currentWeek = []
      }
    })
    if (currentWeek.length) result.push(currentWeek)
    return result
  }, [days])

  return (
    <div>
      <div className="flex gap-1 overflow-x-auto pb-2">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day, di) => (
              <div
                key={di}
                title={day ? `${format(parseISO(day.date), 'MMM d, yyyy')} · ${day.status}` : ''}
                className={cn('h-3 w-3 rounded-sm', day ? STATUS_COLOR[day.status] : 'bg-transparent')}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-ink-500">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-success" /> Present</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-danger" /> Absent</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-warning" /> Leave</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-ink-100 dark:bg-white/10" /> Holiday</span>
      </div>
    </div>
  )
}
