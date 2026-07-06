import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mail, Phone, MapPin, Download, Award, FileText, Code2, Wallet, ShieldAlert, Camera,
} from 'lucide-react'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import toast from 'react-hot-toast'
import { useFetch } from '../hooks/useFetch'
import { fetchProfile } from '../services/apiService'
import SkeletonBlock from '../components/ui/SkeletonBlock'
import ProgressRing from '../components/ui/ProgressRing'
import Badge from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import { useProfile } from '../context/ProfileContext'
import { formatCurrency } from '../utils/formatters'
import { cn } from '../utils/cn'

const TABS = ['Personal', 'Academic', 'Achievements', 'Certificates', 'Skills', 'Documents', 'Projects', 'Fee Details', 'Emergency Contact']

export default function StudentProfile() {
  const { data, loading } = useFetch(fetchProfile, [])
  const [tab, setTab] = useState('Personal')
  const { avatar, setAvatar } = useProfile()

  function handleAvatarUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setAvatar(reader.result)
      toast.success('Profile picture updated')
    }
    reader.readAsDataURL(file)
  }

  if (loading || !data) {
    return (
      <div className="space-y-5">
        <SkeletonBlock height={220} borderRadius={24} />
        <SkeletonBlock height={320} borderRadius={20} />
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="card overflow-hidden">
        <div className="relative h-36 sm:h-44">
          <img src={data.cover} alt="Cover" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
        <div className="relative px-5 pb-5 sm:px-8">
          <div className="absolute -top-12 h-24 w-24">
            <Avatar
              src={avatar ?? data.avatar}
              alt={data.name}
              size={96}
              rounded="rounded-2xl"
              className="h-24 w-24 border-4 border-white shadow-lg dark:border-[#111927]"
              iconClassName="h-9 w-9"
            />
            <label
              htmlFor="avatar-upload"
              className="absolute -bottom-1.5 -right-1.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-dark"
              title="Upload profile picture"
            >
              <Camera className="h-4 w-4" />
            </label>
            <input id="avatar-upload" type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
          </div>
          <div className="flex flex-col gap-3 pt-14 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-xl font-bold text-ink-900 dark:text-white">{data.name}</h1>
              <p className="text-sm text-ink-500">{data.department} · {data.semester} · <span className="font-mono">{data.rollNumber}</span></p>
              <div className="mt-2 flex flex-wrap gap-3 text-xs text-ink-500">
                <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5" /> {data.email}</span>
                <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" /> {data.phone}</span>
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {data.address}</span>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-center">
                <ProgressRing value={data.cgpa * 10} size={56} color="#7C3AED" label={data.cgpa} />
                <p className="mt-1 text-[11px] text-ink-500">CGPA</p>
              </div>
              <div className="text-center">
                <ProgressRing value={data.attendance} size={56} color="#10B981" />
                <p className="mt-1 text-[11px] text-ink-500">Attendance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card overflow-x-auto p-1.5">
        <div className="flex min-w-max gap-1">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                'relative whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-medium transition-colors',
                tab === t ? 'text-primary' : 'text-ink-500 hover:text-ink-900 dark:hover:text-white'
              )}
            >
              {tab === t && <motion.span layoutId="profile-tab" className="absolute inset-0 rounded-xl bg-primary/10" />}
              <span className="relative z-10">{t}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
          {tab === 'Personal' && (
            <div className="card grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
              <div><p className="text-xs text-ink-500">Full Name</p><p className="font-medium text-ink-900 dark:text-white">{data.name}</p></div>
              <div><p className="text-xs text-ink-500">Roll Number</p><p className="font-mono font-medium text-ink-900 dark:text-white">{data.rollNumber}</p></div>
              <div><p className="text-xs text-ink-500">Department</p><p className="font-medium text-ink-900 dark:text-white">{data.department}</p></div>
              <div><p className="text-xs text-ink-500">Semester</p><p className="font-medium text-ink-900 dark:text-white">{data.semester}</p></div>
              <div><p className="text-xs text-ink-500">Email</p><p className="font-medium text-ink-900 dark:text-white">{data.email}</p></div>
              <div><p className="text-xs text-ink-500">Phone</p><p className="font-medium text-ink-900 dark:text-white">{data.phone}</p></div>
              <div className="sm:col-span-2"><p className="text-xs text-ink-500">Address</p><p className="font-medium text-ink-900 dark:text-white">{data.address}</p></div>
            </div>
          )}

          {tab === 'Academic' && (
            <div className="card p-5">
              <h3 className="font-display mb-4 font-semibold text-ink-900 dark:text-white">GPA Progression</h3>
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={data.academics}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="semester" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[6, 10]} tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="gpa" stroke="#2563EB" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 flex flex-wrap gap-2">
                {data.courses.map((c) => <Badge key={c} variant="primary">{c}</Badge>)}
              </div>
            </div>
          )}

          {tab === 'Achievements' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.achievements.map((a) => (
                <div key={a.title} className="card flex items-center gap-3 p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/10 text-warning"><Award className="h-5 w-5" /></span>
                  <div><p className="font-medium text-ink-900 dark:text-white">{a.title}</p><p className="text-xs text-ink-500">{a.year}</p></div>
                </div>
              ))}
            </div>
          )}

          {tab === 'Certificates' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.certificates.map((c) => (
                <div key={c.title} className="card flex items-center justify-between p-4">
                  <div>
                    <p className="font-medium text-ink-900 dark:text-white">{c.title}</p>
                    <p className="text-xs text-ink-500">{c.issuer} · {c.date}</p>
                  </div>
                  <button onClick={() => toast.success(`Downloading ${c.title}`)} className="rounded-lg p-2 text-ink-500 hover:bg-primary/10 hover:text-primary"><Download className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          )}

          {tab === 'Skills' && (
            <div className="card p-5">
              <div className="flex flex-wrap gap-2">
                {data.skills.map((s) => <Badge key={s} variant="secondary">{s}</Badge>)}
              </div>
            </div>
          )}

          {tab === 'Documents' && (
            <div className="card divide-y divide-ink-100 dark:divide-white/10">
              {data.documents.map((d) => (
                <div key={d.name} className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-ink-400" />
                    <div><p className="text-sm font-medium text-ink-900 dark:text-white">{d.name}</p><p className="text-xs text-ink-500">{d.size}</p></div>
                  </div>
                  <button onClick={() => toast.success(`Downloading ${d.name}`)} className="rounded-lg p-2 text-ink-500 hover:bg-primary/10 hover:text-primary"><Download className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          )}

          {tab === 'Projects' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.projects.map((p) => (
                <div key={p.title} className="card p-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary"><Code2 className="h-4 w-4" /></span>
                  <p className="font-display mt-2 font-semibold text-ink-900 dark:text-white">{p.title}</p>
                  <p className="mt-1 text-sm text-ink-500">{p.description}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">{p.tech.map((t) => <Badge key={t} variant="neutral">{t}</Badge>)}</div>
                </div>
              ))}
            </div>
          )}

          {tab === 'Fee Details' && (
            <div className="card p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success"><Wallet className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm text-ink-500">Total fee: {formatCurrency(data.fees.total)}</p>
                  <p className="text-xs text-ink-400">Due date: {data.fees.dueDate}</p>
                </div>
              </div>
              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-ink-100 dark:bg-white/10">
                <div className="h-full rounded-full bg-success" style={{ width: `${(data.fees.paid / data.fees.total) * 100}%` }} />
              </div>
              <div className="mt-2 flex justify-between text-xs text-ink-500">
                <span>Paid: {formatCurrency(data.fees.paid)}</span>
                <span>Due: {formatCurrency(data.fees.due)}</span>
              </div>
            </div>
          )}

          {tab === 'Emergency Contact' && (
            <div className="card flex items-center gap-3 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-danger/10 text-danger"><ShieldAlert className="h-5 w-5" /></span>
              <div>
                <p className="font-medium text-ink-900 dark:text-white">{data.emergencyContact.name} ({data.emergencyContact.relation})</p>
                <p className="text-sm text-ink-500">{data.emergencyContact.phone}</p>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
