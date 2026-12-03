import { useCallback, useEffect, useRef, useState } from 'react'
import { getTasks } from '../api/taskApi'
import { getApiErrorMessage } from '../api/getApiErrorMessage'

export default function useTasks({ pageSize = 10, status = '', searchTerm = '' } = {}) {
  const [tasks, setTasks] = useState([])
  const [pageNumber, setPageNumber] = useState(1)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    pageSize,
    totalCount: 0,
    totalPages: 0,
  })
  const [statusCounts, setStatusCounts] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [loadError, setLoadError] = useState('')
  const hasLoaded = useRef(false)
  const requestId = useRef(0)

  const fetchTasks = useCallback(async ({
    signal,
    blocking = false,
    requestedPageNumber = pageNumber,
  } = {}) => {
    const currentRequestId = ++requestId.current
    if (blocking) {
      setIsLoading(true)
    } else {
      setIsRefreshing(true)
    }
    setLoadError('')

    try {
      const response = await getTasks({
        pageNumber: requestedPageNumber,
        pageSize,
        status,
        searchTerm,
        signal,
      })
      if (signal?.aborted || currentRequestId !== requestId.current) {
        return
      }
      if (
        !response ||
        !Array.isArray(response.items) ||
        !Number.isInteger(response.currentPage) ||
        !Number.isInteger(response.pageSize) ||
        !Number.isInteger(response.totalCount) ||
        !Number.isInteger(response.totalPages) ||
        !response.statusCounts ||
        typeof response.statusCounts !== 'object'
      ) {
        throw new Error('The task service returned an unexpected response.')
      }
      hasLoaded.current = true
      setTasks(response.items)
      setPagination({
        currentPage: response.currentPage,
        pageSize: response.pageSize,
        totalCount: response.totalCount,
        totalPages: response.totalPages,
      })
      setStatusCounts(response.statusCounts)
      if (response.currentPage !== requestedPageNumber) {
        setPageNumber(response.currentPage)
      }
    } catch (error) {
      if (
        signal?.aborted ||
        currentRequestId !== requestId.current ||
        error.code === 'ERR_CANCELED'
      ) {
        return
      }
      setLoadError(
        getApiErrorMessage(error, 'Could not load your tasks. Please try again.'),
      )
    } finally {
      if (!signal?.aborted && currentRequestId === requestId.current) {
        if (blocking) {
          setIsLoading(false)
        } else {
          setIsRefreshing(false)
        }
      }
    }
  }, [pageNumber, pageSize, searchTerm, status])

  useEffect(() => {
    const controller = new AbortController()
    void fetchTasks({
      signal: controller.signal,
      blocking: !hasLoaded.current,
    })
    return () => controller.abort()
  }, [fetchTasks])

  return {
    tasks,
    pageNumber,
    setPageNumber,
    pagination,
    statusCounts,
    isLoading,
    isRefreshing,
    loadError,
    fetchTasks,
  }
}
