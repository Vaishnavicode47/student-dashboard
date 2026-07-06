import { useState, useRef, useEffect } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Bell, MessageSquare, Calendar, Sun, Moon, Menu,
  ChevronRight, Sparkles, LogOut, User, Settings as SettingsIcon,
} from 'lucide-react'
import { format } from 'date-fns'
import { useTheme } from '../../context/ThemeContext'
import { useSidebar } from '../../context/SidebarContext'
import { useAuth } from '../../context/AuthContext'
import { useProfile } from '../../context/ProfileContext'
import { useLiveClock } from '../../hooks/useLiveClock'
import Avatar from '../ui/Avatar'
import { cn } from '../../utils/cn'

const CRUMB_LABELS = {
  '': 'Dashboard',
  students: 'Students',
  courses: 'Courses',
  attendance: 'Attendance',
  notifications: 'Notifications',
  settings: 'Settings',
  profile: 'Profile',
}

function Breadcrumbs() {
  const { pathname } = useLocation()
  const parts = pathname.split('/').filter(Boolean)
  return (
    <div className="hidden items-center gap-1.5 text-sm text-ink-500 md:flex">
      <Link to="/" className="hover:text-primary">Home</Link>
      {parts.length === 0 && <><ChevronRight className="h-3.5 w-3.5" /><span className="font-medium text-ink-900 dark:text-white">Dashboard</span></>}
      {parts.map((part, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5" />
          <span className={cn(i === parts.length - 1 && 'font-medium text-ink-900 dark:text-white')}>
            {CRUMB_LABELS[part] ?? part}
          </span>
        </span>
      ))}
    </div>
  )
}

function Dropdown({ trigger, children, align = 'right' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((p) => !p)} className="focus-ring rounded-full">
        {trigger}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className={cn(
              'card absolute top-full z-30 mt-2 w-72 overflow-hidden p-1.5',
              align === 'right' ? 'right-0' : 'left-0'
            )}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function NotificationItem({ title, message, time, unread }) {
  return (
    <div className="flex gap-3 rounded-lg p-2.5 hover:bg-ink-100 dark:hover:bg-white/5">
      <div className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', unread ? 'bg-primary' : 'bg-transparent')} />
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-ink-900 dark:text-white">{title}</p>
        <p className="truncate text-xs text-ink-500">{message}</p>
        <p className="mt-0.5 text-[11px] text-ink-400">{time}</p>
      </div>
    </div>
  )
}

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme()
  const { setMobileOpen } = useSidebar()
  const { logout } = useAuth()
  const { avatar, name, email } = useProfile()
  const navigate = useNavigate()
  const now = useLiveClock()
  const [query, setQuery] = useState('')

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-30 flex flex-col gap-3 border-b border-ink-100 bg-white/80 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-[#0B1120]/80 sm:px-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button onClick={() => setMobileOpen(true)} className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 lg:hidden dark:hover:bg-white/5">
            <Menu className="h-5 w-5" />
          </button>
          <Breadcrumbs />
        </div>

        <div className="hidden flex-1 max-w-md items-center gap-2 rounded-xl border border-ink-100 bg-ink-100/60 px-3 py-2 focus-within:border-primary/40 focus-within:bg-white dark:border-white/10 dark:bg-white/5 dark:focus-within:bg-white/10 md:flex">
          <Search className="h-4 w-4 shrink-0 text-ink-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search students, courses, records…"
            className="w-full bg-transparent text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none dark:text-white"
          />
          <span className="flex items-center gap-1 rounded-md bg-gradient-to-r from-primary to-secondary px-1.5 py-0.5 text-[10px] font-semibold text-white">
            <Sparkles className="h-3 w-3" /> AI
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div className="hidden flex-col items-end leading-tight sm:flex mr-1">
            <span className="text-xs font-semibold text-ink-900 dark:text-white">{format(now, 'hh:mm:ss a')}</span>
            <span className="text-[11px] text-ink-500">{format(now, 'EEE, MMM d yyyy')}</span>
          </div>

          <button onClick={toggleTheme} className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 dark:hover:bg-white/5" title="Toggle theme">
            {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          <button className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 dark:hover:bg-white/5" title="Calendar">
            <Calendar className="h-[18px] w-[18px]" />
          </button>

          <Dropdown
            trigger={
              <span className="relative flex rounded-lg p-2 text-ink-500 hover:bg-ink-100 dark:hover:bg-white/5" title="Messages">
                <MessageSquare className="h-[18px] w-[18px]" />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-secondary" />
              </span>
            }
          >
            <div className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-ink-400">Messages</div>
            <NotificationItem title="Prof. K. Iyer" message="Please resubmit assignment 3 with citations." time="10m ago" unread />
            <NotificationItem title="Placement Cell" message="Your interview slot is confirmed." time="1h ago" unread />
          </Dropdown>

          <Dropdown
            trigger={
              <span className="relative flex rounded-lg p-2 text-ink-500 hover:bg-ink-100 dark:hover:bg-white/5" title="Notifications">
                <Bell className="h-[18px] w-[18px]" />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-danger" />
              </span>
            }
          >
            <div className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-ink-400">Notifications</div>
            <NotificationItem title="Mid-term marks published" message="DBMS results are now available." time="2h ago" unread />
            <NotificationItem title="Fee reminder" message="₹45,000 due by Aug 15." time="1d ago" unread />
            <Link to="/notifications" className="mt-1 block rounded-lg px-2.5 py-2 text-center text-xs font-medium text-primary hover:bg-primary/5">
              View all notifications
            </Link>
          </Dropdown>

          <Dropdown
            trigger={
              <span className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 hover:bg-ink-100 dark:hover:bg-white/5">
                <Avatar src={avatar} alt={name} size={32} className="ring-2 ring-white dark:ring-white/10" />
              </span>
            }
          >
            <div className="flex items-center gap-3 px-2.5 py-2">
              <Avatar src={avatar} alt={name} size={36} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink-900 dark:text-white">{name}</p>
                <p className="truncate text-xs text-ink-500">{email}</p>
              </div>
            </div>
            <div className="my-1 h-px bg-ink-100 dark:bg-white/10" />
            <Link to="/profile" className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-ink-700 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-white/5">
              <User className="h-4 w-4" /> View profile
            </Link>
            <Link to="/settings" className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-ink-700 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-white/5">
              <SettingsIcon className="h-4 w-4" /> Settings
            </Link>
            <button onClick={handleLogout} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-danger hover:bg-danger/5">
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </Dropdown>
        </div>
      </div>
    </header>
  )
}
