import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Users, BookOpen, CalendarCheck2, Bell, Settings,
  LogOut, ChevronsLeft, ChevronsRight, GraduationCap, X,
} from 'lucide-react'
import { useSidebar } from '../../context/SidebarContext'
import { useAuth } from '../../context/AuthContext'
import { cn } from '../../utils/cn'

const ICONS = {
  LayoutDashboard, Users, BookOpen, CalendarCheck2, Bell, Settings,
}

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
  { label: 'Students', path: '/students', icon: 'Users' },
  { label: 'Courses', path: '/courses', icon: 'BookOpen' },
  { label: 'Attendance', path: '/attendance', icon: 'CalendarCheck2' },
  { label: 'Notifications', path: '/notifications', icon: 'Bell' },
  { label: 'Settings', path: '/settings', icon: 'Settings' },
]

function SidebarContent({ collapsed, onNavigate }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout } = useAuth()

  function handleLogout() {
    logout()
    onNavigate?.()
    navigate('/login', { replace: true })
  }

  return (
    <div className="flex h-full flex-col">
      <div className={cn('flex items-center gap-2.5 px-5 py-6', collapsed && 'justify-center px-0')}>
        <motion.div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl aurora-bg text-white shadow-lg shadow-primary/30"
          whileHover={{ rotate: 8, scale: 1.05 }}
        >
          <GraduationCap className="h-5 w-5" />
        </motion.div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              className="font-display whitespace-nowrap text-base font-bold tracking-tight text-ink-900 dark:text-white"
            >
              Student Dashboard
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.icon]
          const active = location.pathname === item.path
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className="group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors"
              title={collapsed ? item.label : undefined}
            >
              {active && (
                <motion.div
                  layoutId="active-nav-pill"
                  className="absolute inset-0 rounded-xl bg-primary/10 dark:bg-primary/15"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <Icon
                className={cn(
                  'relative z-10 h-[18px] w-[18px] shrink-0 transition-colors',
                  active ? 'text-primary' : 'text-ink-500 group-hover:text-ink-900 dark:group-hover:text-white'
                )}
              />
              {!collapsed && (
                <span className={cn('relative z-10 truncate', active ? 'text-primary' : 'text-ink-700 dark:text-ink-300 group-hover:text-ink-900 dark:group-hover:text-white')}>
                  {item.label}
                </span>
              )}
              {collapsed && (
                <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-lg bg-ink-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 z-20">
                  {item.label}
                </span>
              )}
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-ink-100 p-3 dark:border-white/10">
        <button
          onClick={handleLogout}
          className={cn(
            'group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-500 transition-colors hover:bg-danger/10 hover:text-danger',
            collapsed && 'justify-center'
          )}
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && 'Logout'}
        </button>
      </div>
    </div>
  )
}

export default function Sidebar() {
  const { collapsed, toggleCollapsed, mobileOpen, setMobileOpen } = useSidebar()

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 84 : 256 }}
        transition={{ type: 'spring', stiffness: 300, damping: 32 }}
        className="relative hidden shrink-0 border-r border-ink-100 bg-white dark:border-white/10 dark:bg-[#0B1120] lg:block"
      >
        <SidebarContent collapsed={collapsed} />
        <button
          onClick={toggleCollapsed}
          className="absolute -right-3 top-8 flex h-6 w-6 items-center justify-center rounded-full border border-ink-100 bg-white text-ink-500 shadow-md hover:text-primary dark:border-white/10 dark:bg-[#111927]"
        >
          {collapsed ? <ChevronsRight className="h-3.5 w-3.5" /> : <ChevronsLeft className="h-3.5 w-3.5" />}
        </button>
      </motion.aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-ink-900/50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl dark:bg-[#0B1120] lg:hidden"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute right-4 top-6 text-ink-500"
              >
                <X className="h-5 w-5" />
              </button>
              <SidebarContent collapsed={false} onNavigate={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
