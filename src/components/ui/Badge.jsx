import { cn } from '../../utils/cn'

const VARIANTS = {
  primary: 'bg-primary/10 text-primary dark:bg-primary/20',
  success: 'bg-success/10 text-success dark:bg-success/20',
  warning: 'bg-warning/10 text-warning dark:bg-warning/20',
  danger: 'bg-danger/10 text-danger dark:bg-danger/20',
  secondary: 'bg-secondary/10 text-secondary dark:bg-secondary/20',
  neutral: 'bg-ink-100 text-ink-700 dark:bg-white/5 dark:text-ink-300',
}

export default function Badge({ children, variant = 'neutral', dot = false, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
        VARIANTS[variant],
        className
      )}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', VARIANTS[variant].split(' ')[1]?.replace('text-', 'bg-'))} />}
      {children}
    </span>
  )
}
