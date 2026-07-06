import { useFetch } from '../hooks/useFetch'
import { fetchDashboard } from '../services/apiService'
import SkeletonBlock from '../components/ui/SkeletonBlock'
import KpiCard from '../components/dashboard/KpiCard'
import AnalyticsSection from '../components/dashboard/AnalyticsSection'
import ScheduleTimeline from '../components/dashboard/ScheduleTimeline'
import ExamCountdownCard from '../components/dashboard/ExamCountdownCard'
import QuickActions from '../components/dashboard/QuickActions'
import ActivityTimeline from '../components/dashboard/ActivityTimeline'

export default function Dashboard() {
  const { data, loading } = useFetch(fetchDashboard, [])

  if (loading || !data) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <SkeletonBlock count={6} height={130} borderRadius={20} className="contents" />
        </div>
        <SkeletonBlock height={280} borderRadius={20} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-xl font-bold text-ink-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-ink-500">Overview of academic performance and activity</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {data.kpis.map((kpi, i) => (
          <KpiCard key={kpi.id} kpi={kpi} index={i} />
        ))}
      </div>

      <AnalyticsSection
        attendanceTrend={data.attendanceTrend}
        gpaTrend={data.gpaTrend}
        subjectPerformance={data.subjectPerformance}
        courseCompletion={data.courseCompletion}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <ScheduleTimeline items={data.schedule} />

        <div className="card p-5 lg:col-span-2">
          <h3 className="font-display mb-4 font-semibold text-ink-900 dark:text-white">Upcoming Exams</h3>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {data.exams.map((exam, i) => (
              <ExamCountdownCard key={exam.id} exam={exam} index={i} />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <QuickActions />
        <ActivityTimeline items={data.activity} />
      </div>
    </div>
  )
}
