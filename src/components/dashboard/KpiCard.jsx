import { motion } from 'framer-motion'
import { ResponsiveContainer, AreaChart, Area } from 'recharts'
import {
  Users, BookOpen, CalendarCheck2, GraduationCap, ClipboardList, Award, TrendingUp, TrendingDown,
} from 'lucide-react'
import { useCountUp } from '../../hooks/useCountUp'
import ProgressRing from '../ui/ProgressRing'
import { cn } from '../../utils/cn'

const ICONS = { Users, BookOpen, CalendarCheck2, GraduationCap, ClipboardList, Award }

const COLOR_MAP = {
  primary: { text: 'text-primary', bg: 'bg-primary/10', stroke: '#2563EB' },
  secondary: { text: 'text-secondary', bg: 'bg-secondary/10', stroke: '#7C3AED' },
  success: { text: 'text-success', bg: 'bg-success/10', stroke: '#10B981' },
  warning: { text: 'text-warning', bg: 'bg-warning/10', stroke: '#F59E0B' },
  danger: { text: 'text-danger', bg: 'bg-danger/10', stroke: '#EF4444' },
}

export default function KpiCard({ kpi, index = 0 }) {
  const Icon = ICONS[kpi.icon] ?? Users
  const colors = COLOR_MAP[kpi.color] ?? COLOR_MAP.primary
  const animatedValue = useCountUp(kpi.value)
  const isPositive = kpi.change >= 0
  const isPercentRing = kpi.suffix === '%'

  const chartData = kpi.trend.map((v, i) => ({ i, v }))

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="card group relative overflow-hidden p-5"
    >
      <div className="flex items-start justify-between">
        <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl', colors.bg)}>
          <Icon className={cn('h-5 w-5', colors.text)} />
        </div>
        {isPercentRing ? (
          <ProgressRing value={kpi.value} size={44} strokeWidth={4} color={colors.stroke} label={`${Math.round(kpi.value)}%`} />
        ) : (
          <div className="h-11 w-20 opacity-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id={`grad-${kpi.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={colors.stroke} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={colors.stroke} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="v" stroke={colors.stroke} strokeWidth={2} fill={`url(#grad-${kpi.id})`} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <p className="mt-4 text-sm text-ink-500">{kpi.label}</p>
      <div className="mt-1 flex items-end justify-between">
        <p className="font-display text-2xl font-bold text-ink-900 dark:text-white">
          {kpi.id === 'cgpa' ? animatedValue.toFixed(1) : Math.round(animatedValue).toLocaleString('en-IN')}
          {kpi.suffix ?? ''}
        </p>
        <span className={cn('flex items-center gap-0.5 text-xs font-semibold', isPositive ? 'text-success' : 'text-danger')}>
          {isPositive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
          {Math.abs(kpi.change)}{typeof kpi.change === 'number' && Number.isInteger(kpi.change) ? '' : '%'}
        </span>
      </div>
    </motion.div>
  )
}
