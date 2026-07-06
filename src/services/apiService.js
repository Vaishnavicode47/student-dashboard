import axiosClient from '../api/axiosClient'
import toast from 'react-hot-toast'

import dashboardMock from '../mock-data/dashboard.json'
import studentsMock from '../mock-data/students.json'
import profileMock from '../mock-data/profile.json'
import coursesMock from '../mock-data/courses.json'
import attendanceMock from '../mock-data/attendance.json'
import notificationsMock from '../mock-data/notifications.json'

/**
 * Generic "call the real API, fall back to mock data" wrapper.
 * Every page uses this so the loading skeleton -> toast -> mock-data
 * pattern is identical everywhere, and only the endpoint/mock pair changes.
 */
async function withFallback({ endpoint, mock, label, silent = false }) {
  try {
    const { data } = await axiosClient.get(endpoint)
    return data
  } catch (error) {
    if (!silent) {
      toast.error(`${label}: live API unreachable, showing sample data`, {
        id: `fallback-${endpoint}`,
      })
    }
    // Simulate a small network delay so skeleton loaders feel real.
    await new Promise((resolve) => setTimeout(resolve, 500))
    return mock
  }
}

export const fetchDashboard = () =>
  withFallback({ endpoint: '/dashboard', mock: dashboardMock, label: 'Dashboard' })

export const fetchStudents = () =>
  withFallback({ endpoint: '/students', mock: studentsMock, label: 'Students' })

export const fetchProfile = () =>
  withFallback({ endpoint: '/profile', mock: profileMock, label: 'Profile' })

export const fetchCourses = () =>
  withFallback({ endpoint: '/courses', mock: coursesMock, label: 'Courses' })

export const fetchAttendance = () =>
  withFallback({ endpoint: '/attendance', mock: attendanceMock, label: 'Attendance' })

export const fetchNotifications = () =>
  withFallback({ endpoint: '/notifications', mock: notificationsMock, label: 'Notifications' })
