# Student Dashboard

A premium, enterprise-style Student ERP dashboard built with React 19, Vite, Tailwind CSS v4, Framer Motion, Recharts, and React Router.

## Getting started

```bash
npm install
npm run dev      # start local dev server
npm run build    # production build
```

## Stack

- React 19 + Vite
- React Router DOM (client-side routing)
- Tailwind CSS v4 (design tokens in `src/index.css`)
- Framer Motion (page transitions, micro-interactions)
- Recharts (attendance/GPA/subject/course charts)
- lucide-react (icons)
- react-hot-toast (notifications)
- react-loading-skeleton (loading states)
- date-fns (dates, live clock, countdowns)
- Axios (API layer with automatic mock-data fallback)

## Architecture

```
src/
  api/            axios client (points at an intentionally unreachable base URL)
  services/       apiService.js — every call: try real API -> fail -> toast -> mock JSON
  mock-data/      dashboard.json, students.json, profile.json, courses.json,
                  attendance.json, notifications.json
  context/        ThemeContext (dark mode), SidebarContext (collapse/mobile drawer)
  hooks/          useFetch, useCountUp, useLiveClock
  components/
    layout/       Sidebar, Navbar, MainLayout
    dashboard/    HeroCard, KpiCard, AnalyticsSection, ScheduleTimeline,
                  ExamCountdownCard, QuickActions, ActivityTimeline
    students/     StudentTable, StudentGrid, StatusBadge
    attendance/   Heatmap
    ui/           ProgressRing, Badge, EmptyState, SkeletonBlock
  pages/          Dashboard, Students, StudentProfile, Courses, Attendance,
                  Notifications, Settings, NotFound
  utils/          cn (classnames), formatters
  constants/      nav items, API base URL
```

## Switching to a real backend

Every page fetches through `src/services/apiService.js`, which always tries
the real endpoint first and only falls back to the matching mock JSON file on
failure (with a toast notification). To go live: change `API_BASE_URL` in
`src/constants/index.js` — no component code needs to change.

## Notes / scope

This delivers the full app shell, routing, dark mode, and every page from the
brief with real interactions (search, sort, pagination, filters, tabs,
countdowns, heatmap, toasts). Things intentionally kept lighter than a full
production build: no real auth/backend, no PDF/Excel export byte generation
(buttons show a success toast — wire up your export lib of choice), and
course "lesson player" sub-pages (modules/quizzes/discussion) are represented
as counts on the course card rather than fully separate routes. Everything is
plain, readable React — easy to extend.
