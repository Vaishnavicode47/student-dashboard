import { motion } from 'framer-motion'
import { Star, Users, PlayCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { useFetch } from '../hooks/useFetch'
import { fetchCourses } from '../services/apiService'
import SkeletonBlock from '../components/ui/SkeletonBlock'
import ProgressRing from '../components/ui/ProgressRing'

export default function Courses() {
  const { data, loading } = useFetch(fetchCourses, [])

  if (loading || !data) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <SkeletonBlock count={6} height={280} borderRadius={20} className="contents" />
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl font-bold text-ink-900 dark:text-white">Courses</h1>
        <p className="text-sm text-ink-500">Continue where you left off</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.courses.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -6 }}
            className="card group overflow-hidden"
          >
            <div className="relative h-36 overflow-hidden">
              <img src={c.thumbnail} alt={c.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <button
                onClick={() => toast.success(`Resuming ${c.name}`)}
                className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100"
              >
                <PlayCircle className="h-12 w-12 text-white drop-shadow-lg" />
              </button>
              <span className="absolute bottom-2 left-3 rounded-md bg-black/50 px-2 py-0.5 text-xs font-medium text-white backdrop-blur">
                {c.credits} Credits
              </span>
            </div>

            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-display font-semibold text-ink-900 dark:text-white">{c.name}</p>
                  <p className="text-xs text-ink-500">{c.faculty}</p>
                </div>
                <ProgressRing value={c.progress} size={44} strokeWidth={4} color="#2563EB" />
              </div>

              <div className="mt-3 flex items-center gap-4 text-xs text-ink-500">
                <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-warning text-warning" /> {c.rating}</span>
                <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {c.students}</span>
                <span>{c.modules} modules</span>
              </div>

              <button
                onClick={() => toast.success(`Continuing ${c.name}`)}
                className="mt-3 w-full rounded-xl bg-primary py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Continue Learning
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
