import axios from 'axios'

let accessToken = null
let authenticatedRole = null

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5188',
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = error.config?.url || ''
    const isAuthRequest = requestUrl.startsWith('/auth/')

    if (error.response?.status === 401 && accessToken && !isAuthRequest) {
      setAuthToken(null)
      window.location.replace('/login')
    }

    return Promise.reject(error)
  },
)

export function setAuthToken(token, role = null) {
  accessToken = token || null
  authenticatedRole = accessToken && ['Admin', 'User'].includes(role) ? role : null
}

export function hasAuthToken() {
  return Boolean(accessToken)
}

export function getAuthRole() {
  return authenticatedRole
}
