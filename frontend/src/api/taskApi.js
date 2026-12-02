import { apiClient } from './apiClient'

export async function getTasks(signal) {
  const response = await apiClient.get('/tasks', { signal })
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
