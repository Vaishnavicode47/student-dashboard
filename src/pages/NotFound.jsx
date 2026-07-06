import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="aurora-bg flex h-20 w-20 items-center justify-center rounded-3xl text-white shadow-xl shadow-primary/30">
        <Compass className="h-9 w-9" />
      </motion.div>
      <h1 className="font-display mt-6 text-5xl font-extrabold text-ink-900 dark:text-white">404</h1>
      <p className="mt-2 max-w-sm text-sm text-ink-500">This page doesn't exist. It might have been moved, renamed, or never built.</p>
      <Link to="/" className="mt-6 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/30 hover:bg-primary-dark">
        Back to Dashboard
      </Link>
    </div>
  )
}
