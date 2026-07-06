import { motion } from 'framer-motion'

/** Circular progress indicator used across KPI cards, profile, courses. */
export default function ProgressRing({
  value = 0,
  size = 56,
  strokeWidth = 6,
  color = '#2563EB',
  trackColor = 'rgba(148,163,184,0.25)',
  label,
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (Math.min(value, 100) / 100) * circumference

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke={trackColor} strokeWidth={strokeWidth} fill="none" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
      </svg>
      <span className="absolute text-xs font-semibold font-display" style={{ color }}>
        {label ?? `${Math.round(value)}%`}
      </span>
    </div>
  )
}
