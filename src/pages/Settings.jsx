import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  User, Lock, Palette, Globe, Bell, ShieldCheck, Laptop2, Database, Trash2,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useTheme } from '../context/ThemeContext'
import { useProfile } from '../context/ProfileContext'
import { cn } from '../utils/cn'

const SECTIONS = [
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'password', label: 'Password', icon: Lock },
  { key: 'theme', label: 'Theme', icon: Palette },
  { key: 'language', label: 'Language', icon: Globe },
  { key: 'notifications', label: 'Notification Preferences', icon: Bell },
  { key: 'security', label: 'Security', icon: ShieldCheck },
  { key: 'devices', label: 'Connected Devices', icon: Laptop2 },
  { key: 'export', label: 'Export Data', icon: Database },
  { key: 'delete', label: 'Delete Account', icon: Trash2 },
]

function Toggle({ enabled, onChange }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={cn('h-6 w-11 rounded-full p-0.5 transition-colors', enabled ? 'bg-primary' : 'bg-ink-200 dark:bg-white/10')}
    >
      <motion.span layout className="block h-5 w-5 rounded-full bg-white shadow" style={{ marginLeft: enabled ? '20px' : '0px' }} />
    </button>
  )
}

export default function Settings() {
  const [active, setActive] = useState('profile')
  const { isDark, toggleTheme } = useTheme()
  const { name, email } = useProfile()
  const [prefs, setPrefs] = useState({ email: true, sms: false, push: true, digest: true })

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
      <div className="card h-fit p-2 lg:col-span-1">
        {SECTIONS.map((s) => (
          <button
            key={s.key}
            onClick={() => setActive(s.key)}
            className={cn(
              'flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors',
              active === s.key ? 'bg-primary/10 text-primary' : 'text-ink-600 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-white/5'
            )}
          >
            <s.icon className="h-4 w-4 shrink-0" /> {s.label}
          </button>
        ))}
      </div>

      <div className="card p-6 lg:col-span-3">
        {active === 'profile' && (
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-ink-900 dark:text-white">Profile</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div><label className="text-xs text-ink-500">Full name</label><input defaultValue={name} key={name} className="mt-1 w-full rounded-xl border border-ink-100 px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5 dark:text-white" /></div>
              <div><label className="text-xs text-ink-500">Email</label><input defaultValue={email} key={email} className="mt-1 w-full rounded-xl border border-ink-100 px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5 dark:text-white" /></div>
            </div>
            <button onClick={() => toast.success('Profile updated')} className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark">Save changes</button>
          </div>
        )}

        {active === 'password' && (
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-ink-900 dark:text-white">Change password</h3>
            <input type="password" placeholder="Current password" className="w-full rounded-xl border border-ink-100 px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5 dark:text-white" />
            <input type="password" placeholder="New password" className="w-full rounded-xl border border-ink-100 px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5 dark:text-white" />
            <button onClick={() => toast.success('Password updated')} className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark">Update password</button>
          </div>
        )}

        {active === 'theme' && (
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-ink-900 dark:text-white">Theme</h3>
            <div className="flex items-center justify-between rounded-xl border border-ink-100 p-4 dark:border-white/10">
              <div><p className="text-sm font-medium text-ink-900 dark:text-white">Dark mode</p><p className="text-xs text-ink-500">Switch between light and dark appearance</p></div>
              <Toggle enabled={isDark} onChange={toggleTheme} />
            </div>
          </div>
        )}

        {active === 'language' && (
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-ink-900 dark:text-white">Language</h3>
            <select className="w-full max-w-xs rounded-xl border border-ink-100 px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5 dark:text-white">
              <option>English (India)</option>
              <option>Hindi</option>
              <option>Tamil</option>
            </select>
          </div>
        )}

        {active === 'notifications' && (
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-ink-900 dark:text-white">Notification preferences</h3>
            {[
              { key: 'email', label: 'Email notifications' },
              { key: 'sms', label: 'SMS alerts' },
              { key: 'push', label: 'Push notifications' },
              { key: 'digest', label: 'Weekly digest' },
            ].map((p) => (
              <div key={p.key} className="flex items-center justify-between rounded-xl border border-ink-100 p-3.5 dark:border-white/10">
                <span className="text-sm text-ink-700 dark:text-ink-300">{p.label}</span>
                <Toggle enabled={prefs[p.key]} onChange={(v) => setPrefs((prev) => ({ ...prev, [p.key]: v }))} />
              </div>
            ))}
          </div>
        )}

        {active === 'security' && (
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-ink-900 dark:text-white">Security</h3>
            <div className="flex items-center justify-between rounded-xl border border-ink-100 p-4 dark:border-white/10">
              <div><p className="text-sm font-medium text-ink-900 dark:text-white">Two-factor authentication</p><p className="text-xs text-ink-500">Add an extra layer of security</p></div>
              <button onClick={() => toast.success('2FA setup started')} className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">Enable</button>
            </div>
          </div>
        )}

        {active === 'devices' && (
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-ink-900 dark:text-white">Connected devices</h3>
            {['Chrome on Windows · Bengaluru', 'Safari on iPhone 15 · Bengaluru'].map((d) => (
              <div key={d} className="flex items-center justify-between rounded-xl border border-ink-100 p-3.5 text-sm dark:border-white/10">
                <span className="text-ink-700 dark:text-ink-300">{d}</span>
                <button onClick={() => toast.success('Device signed out')} className="text-xs font-medium text-danger">Sign out</button>
              </div>
            ))}
          </div>
        )}

        {active === 'export' && (
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-ink-900 dark:text-white">Export your data</h3>
            <p className="text-sm text-ink-500">Download a copy of your academic records, attendance, and profile data.</p>
            <button onClick={() => toast.success('Export started — check your email')} className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark">Request export</button>
          </div>
        )}

        {active === 'delete' && (
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-danger">Delete account</h3>
            <p className="text-sm text-ink-500">This action is permanent and will remove all your academic data.</p>
            <button onClick={() => toast.error('Account deletion requires admin approval')} className="rounded-xl bg-danger px-4 py-2 text-sm font-semibold text-white hover:bg-red-600">Delete my account</button>
          </div>
        )}
      </div>
    </div>
  )
}
