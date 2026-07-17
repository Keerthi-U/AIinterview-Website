// Centralized axios client.
// In dev, Vite proxies "/api" to Flask (see vite.config.js).
// In prod, set VITE_API_URL to the backend's origin.
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
})

// Attach JWT to every request if present.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('intervia_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Auto-logout on 401.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      localStorage.removeItem('intervia_token')
      localStorage.removeItem('intervia_user')
    }
    return Promise.reject(err)
  }
)

export default api
