import { useCallback, useEffect, useState } from 'react'
import { getTasks } from '../api/taskApi'
import { getApiErrorMessage } from '../api/getApiErrorMessage'

export default function useTasks() {
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [loadError, setLoadError] = useState('')

  const fetchTasks = useCallback(async ({ signal, blocking = false } = {}) => {
    if (blocking) {
      setIsLoading(true)
    } else {
      setIsRefreshing(true)
    }
    setLoadError('')

    try {
      const response = await getTasks(signal)
      if (!Array.isArray(response)) {
        throw new Error('The task service returned an unexpected response.')
      }
      setTasks(response)
    } catch (error) {
      if (signal?.aborted || error.code === 'ERR_CANCELED') {
        return
      }
      setLoadError(
        getApiErrorMessage(error, 'Could not load your tasks. Please try again.'),
      )
    } finally {
      if (!signal?.aborted) {
        if (blocking) {
          setIsLoading(false)
        } else {
          setIsRefreshing(false)
        }
      }
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    void fetchTasks({ signal: controller.signal, blocking: true })
    return () => controller.abort()
  }, [fetchTasks])

  return {
    tasks,
    isLoading,
    isRefreshing,
    loadError,
    fetchTasks,
  }
}
