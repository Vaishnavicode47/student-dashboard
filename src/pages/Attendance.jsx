import { motion } from 'framer-motion'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { CalendarCheck2, CheckCircle2, XCircle, Clock3, TrendingUp, Download, FileSpreadsheet } from 'lucide-react'
import toast from 'react-hot-toast'
import { useFetch } from '../hooks/useFetch'
import { fetchAttendance } from '../services/apiService'
import SkeletonBlock from '../components/ui/SkeletonBlock'
import Heatmap from '../components/attendance/Heatmap'
import ProgressRing from '../components/ui/ProgressRing'

const CARD_CONFIG = [
  { key: 'overall', label: 'Overall Attendance', icon: CalendarCheck2, color: 'text-primary bg-primary/10', suffix: '%' },
  { key: 'present', label: 'Present', icon: CheckCircle2, color: 'text-success bg-success/10' },
  { key: 'absent', label: 'Absent', icon: XCircle, color: 'text-danger bg-danger/10' },
  { key: 'leave', label: 'Leave', icon: Clock3, color: 'text-warning bg-warning/10' },
]

export default function Attendance() {
  const { data, loading } = useFetch(fetchAttendance, [])

  if (loading || !data) {
    return (
      <div className="space-y-5">
        <SkeletonBlock height={100} borderRadius={20} count={4} />
        <SkeletonBlock height={260} borderRadius={20} />
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-ink-900 dark:text-white">Attendance</h1>
          <p className="text-sm text-ink-500">Track your presence across all subjects</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => toast.success('PDF report downloaded')} className="flex items-center gap-1.5 rounded-xl border border-ink-100 px-3 py-2 text-sm font-medium text-ink-700 hover:border-primary/40 hover:text-primary dark:border-white/10 dark:text-ink-300">
            <Download className="h-4 w-4" /> PDF
          </button>
          <button onClick={() => toast.success('Excel sheet exported')} className="flex items-center gap-1.5 rounded-xl border border-ink-100 px-3 py-2 text-sm font-medium text-ink-700 hover:border-primary/40 hover:text-primary dark:border-white/10 dark:text-ink-300">
            <FileSpreadsheet className="h-4 w-4" /> Excel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {CARD_CONFIG.map((card, i) => (
          <motion.div key={card.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card p-4">
            <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.color}`}><card.icon className="h-4.5 w-4.5" /></span>
            <p className="mt-3 text-xs text-ink-500">{card.label}</p>
            <p className="font-display text-xl font-bold text-ink-900 dark:text-white">{data.summary[card.key]}{card.suffix ?? ''}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <h3 className="font-display mb-3 font-semibold text-ink-900 dark:text-white">Attendance Heatmap</h3>
          <Heatmap days={data.heatmap} />
        </div>

        <div className="card flex flex-col items-center justify-center p-5 text-center">
          <ProgressRing value={data.prediction.projected} size={100} strokeWidth={8} color="#2563EB" />
          <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-ink-900 dark:text-white"><TrendingUp className="h-4 w-4 text-success" /> Prediction</p>
          <p className="mt-1 text-xs text-ink-500">{data.prediction.note}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="card p-5">
          <h3 className="font-display mb-3 font-semibold text-ink-900 dark:text-white">Monthly Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data.monthly}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.2)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[70, 100]} tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="attendance" fill="#2563EB" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card overflow-hidden p-5">
          <h3 className="font-display mb-3 font-semibold text-ink-900 dark:text-white">Subject-wise Attendance</h3>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-xs text-ink-500">
                <th className="pb-2 font-medium">Subject</th>
                <th className="pb-2 font-medium">Present</th>
                <th className="pb-2 font-medium">Total</th>
                <th className="pb-2 font-medium">%</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 dark:divide-white/10">
              {data.subjectwise.map((s) => (
                <tr key={s.subject}>
                  <td className="py-2.5 font-medium text-ink-900 dark:text-white">{s.subject}</td>
                  <td className="py-2.5 text-ink-500">{s.present}</td>
                  <td className="py-2.5 text-ink-500">{s.total}</td>
                  <td className="py-2.5">
                    <span className={s.percent >= 85 ? 'text-success font-semibold' : 'text-warning font-semibold'}>{s.percent}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
