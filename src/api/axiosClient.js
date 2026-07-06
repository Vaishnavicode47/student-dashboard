import axios from 'axios'
import { API_BASE_URL } from '../constants'

// NOTE: This base URL is intentionally invalid/unreachable in this environment.
// Every service call below always attempts the real request first, then falls
// back to local mock JSON on failure — so swapping in a real backend later
// only means changing API_BASE_URL, no UI/component code changes required.
const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 6000,
  headers: { 'Content-Type': 'application/json' },
})

axiosClient.interceptors.request.use((config) => {
  const token = null // wire up real auth token here later
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default axiosClient
