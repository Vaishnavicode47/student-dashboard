import { useState } from 'react'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GraduationCap, Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  if (isAuthenticated) {
    return <Navigate to={location.state?.from?.pathname ?? '/'} replace />
  }

  function validate() {
    const errors = {}
    const trimmedEmail = email.trim()
    if (!trimmedEmail) {
      errors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Enter a valid email address.'
    }
    if (!password) {
      errors.password = 'Password is required.'
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!validate()) return
    setLoading(true)
    try {
      await login({ email: email.trim(), password, remember })
      toast.success('Welcome back!')
      navigate(location.state?.from?.pathname ?? '/', { replace: true })
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleForgotPassword() {
    if (!email) {
      toast.error('Enter your email first, then tap "Forgot password".')
      return
    }
    toast.success(`If an account exists for ${email}, a reset link has been sent.`)
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-surface p-4 dark:bg-[#0B1120]">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card relative z-10 w-full max-w-md overflow-hidden p-0"
      >
        <div className="aurora-bg relative flex flex-col items-center gap-2 px-6 py-8 text-white">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 shadow-lg backdrop-blur">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h1 className="font-display text-lg font-bold tracking-tight">Student Dashboard</h1>
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-6 text-center">
            <h2 className="font-display text-xl font-bold text-ink-900 dark:text-white">Welcome Back!</h2>
            <p className="mt-1 text-sm text-ink-500">Please sign in to continue.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="text-xs font-medium text-ink-500">Student Email</label>
              <div
                className={`mt-1 flex items-center gap-2 rounded-xl border px-3 py-2.5 focus-within:border-primary/40 dark:bg-white/5 ${
                  fieldErrors.email ? 'border-danger/60' : 'border-ink-100 dark:border-white/10'
                }`}
              >
                <Mail className="h-4 w-4 shrink-0 text-ink-400" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }))
                  }}
                  placeholder="vaishnavi@email.com"
                  className="w-full bg-transparent text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none dark:text-white"
                />
              </div>
              {fieldErrors.email && (
                <p className="mt-1 text-xs font-medium text-danger">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="text-xs font-medium text-ink-500">Password</label>
              <div
                className={`mt-1 flex items-center gap-2 rounded-xl border px-3 py-2.5 focus-within:border-primary/40 dark:bg-white/5 ${
                  fieldErrors.password ? 'border-danger/60' : 'border-ink-100 dark:border-white/10'
                }`}
              >
                <Lock className="h-4 w-4 shrink-0 text-ink-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }))
                  }}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="shrink-0 text-ink-400 hover:text-ink-700 dark:hover:text-ink-200"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="mt-1 text-xs font-medium text-danger">{fieldErrors.password}</p>
              )}
            </div>

            {error && (
              <p className="rounded-lg bg-danger/10 px-3 py-2 text-xs font-medium text-danger">{error}</p>
            )}

            <div className="flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-ink-600 dark:text-ink-300">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-ink-300 text-primary focus:ring-primary"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-xs font-medium text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.015 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              className="aurora-bg flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-shadow hover:shadow-xl hover:shadow-primary/35 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              {loading ? 'Signing in…' : 'Login'}
            </motion.button>
          </form>

          <p className="mt-6 text-center text-[11px] text-ink-400">
            Demo access: any email address with a password of 4+ characters.
          </p>

          <p className="mt-4 text-center text-sm text-ink-500">
            Don&apos;t have an account?{' '}
            <button
              type="button"
              onClick={() => toast('Sign up is not available in this demo yet.')}
              className="font-semibold text-primary hover:underline"
            >
              Sign Up
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
