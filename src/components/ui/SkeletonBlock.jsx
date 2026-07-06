import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { useTheme } from '../../context/ThemeContext'

/** Wraps react-loading-skeleton with theme-aware colors. */
export default function SkeletonBlock({ count = 1, height, borderRadius = 12, className }) {
  const { isDark } = useTheme()
  return (
    <div className={className}>
      <Skeleton
        count={count}
        height={height}
        borderRadius={borderRadius}
        baseColor={isDark ? '#1a2233' : '#e2e8f0'}
        highlightColor={isDark ? '#242e42' : '#f1f5f9'}
      />
    </div>
  )
}
