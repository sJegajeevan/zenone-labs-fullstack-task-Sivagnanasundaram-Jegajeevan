import { apiClient } from './apiClient'

export async function getAdminDashboardSummary({ signal } = {}) {
  const response = await apiClient.get('/admin/dashboard-summary', { signal })
  return response.data
}

export async function getAdminUsers({
  pageNumber = 1,
  pageSize = 10,
  searchTerm = '',
  signal,
} = {}) {
  const response = await apiClient.get('/admin/users', {
    params: { pageNumber, pageSize, searchTerm: searchTerm.trim() || undefined },
    signal,
  })
  return response.data
}
