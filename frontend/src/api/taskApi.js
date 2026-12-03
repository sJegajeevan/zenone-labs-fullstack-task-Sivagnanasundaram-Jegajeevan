import { apiClient } from './apiClient'

export async function getTasks({
  pageNumber = 1,
  pageSize = 10,
  status,
  searchTerm,
  signal,
} = {}) {
  const params = { pageNumber, pageSize }
  if (status) {
    params.status = status
  }
  if (searchTerm?.trim()) {
    params.searchTerm = searchTerm.trim()
  }

  const response = await apiClient.get('/tasks', { params, signal })
  return response.data
}

export async function createTask(task) {
  const response = await apiClient.post('/tasks', task)
  return response.data
}

export async function updateTask(id, task) {
  const response = await apiClient.put(`/tasks/${id}`, task)
  return response.data
}

export async function deleteTask(id) {
  await apiClient.delete(`/tasks/${id}`)
}
