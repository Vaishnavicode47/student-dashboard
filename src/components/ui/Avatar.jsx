import { User } from 'lucide-react'
import { cn } from '../../utils/cn'

/**
 * Renders an image avatar when `src` is provided, otherwise a neutral
 * placeholder icon — used so no profile picture is hardcoded by default.
 */
export default function Avatar({ src, alt = 'Avatar', size = 40, rounded = 'rounded-full', className, iconClassName }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        style={{ height: size, width: size }}
        className={cn('shrink-0 object-cover', rounded, className)}
      />
    )
  }

  return (
    <span
      style={{ height: size, width: size }}
      className={cn(
        'flex shrink-0 items-center justify-center bg-ink-100 text-ink-400 dark:bg-white/10 dark:text-ink-300',
        rounded,
        className
      )}
    >
      <User className={cn('h-1/2 w-1/2', iconClassName)} />
    </span>
  )
}
