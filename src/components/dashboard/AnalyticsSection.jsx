import { motion } from 'framer-motion'
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from 'recharts'

const PIE_COLORS = ['#2563EB', '#7C3AED', '#CBD5E1']

function ChartCard({ title, subtitle, children, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35 }}
      className={`card p-5 ${className ?? ''}`}
    >
      <div className="mb-4">
        <h3 className="font-display font-semibold text-ink-900 dark:text-white">{title}</h3>
        {subtitle && <p className="text-xs text-ink-500">{subtitle}</p>}
      </div>
      {children}
    </motion.div>
  )
}

const tooltipStyle = {
  borderRadius: 12,
  border: '1px solid rgba(15,23,42,0.08)',
  fontSize: 12,
  boxShadow: '0 8px 24px -12px rgba(15,23,42,0.25)',
}

export default function AnalyticsSection({ attendanceTrend, gpaTrend, subjectPerformance, courseCompletion }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      <ChartCard title="Attendance Trend" subtitle="Last 6 months" className="lg:col-span-2">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={attendanceTrend}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.2)" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
            <YAxis domain={[70, 100]} tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="attendance" stroke="#2563EB" strokeWidth={3} dot={{ r: 4, fill: '#2563EB' }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Course Completion" subtitle="Overall status">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={courseCompletion} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={4}>
              {courseCompletion.map((entry, i) => (
                <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
        <div className="mt-2 flex flex-wrap justify-center gap-3 text-xs text-ink-500">
          {courseCompletion.map((entry, i) => (
            <span key={entry.name} className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
              {entry.name} ({entry.value}%)
            </span>
          ))}
        </div>
      </ChartCard>

      <ChartCard title="GPA Trend" subtitle="Semester-wise">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={gpaTrend}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.2)" />
            <XAxis dataKey="semester" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
            <YAxis domain={[6, 10]} tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="gpa" fill="#7C3AED" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Subject Performance" subtitle="Current semester" className="lg:col-span-2">
        <ResponsiveContainer width="100%" height={220}>
          <RadarChart data={subjectPerformance}>
            <PolarGrid stroke="rgba(148,163,184,0.3)" />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#64748B' }} />
            <Radar dataKey="score" stroke="#2563EB" fill="#2563EB" fillOpacity={0.25} strokeWidth={2} />
            <Tooltip contentStyle={tooltipStyle} />
          </RadarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  )
}
