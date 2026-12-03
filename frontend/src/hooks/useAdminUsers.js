import { useEffect, useState } from 'react'
import { getAdminUsers } from '../api/adminApi'
import { getApiErrorMessage } from '../api/getApiErrorMessage'

export default function useAdminUsers({ pageNumber, searchTerm, pageSize = 10 }) {
  const [userPage, setUserPage] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    setIsLoading(true)
    setError('')

    const timeoutId = setTimeout(async () => {
      try {
        const result = await getAdminUsers({
          pageNumber,
          pageSize,
          searchTerm,
          signal: controller.signal,
        })
        if (!controller.signal.aborted) {
          setUserPage(result)
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(
            getApiErrorMessage(
              requestError,
              'Could not load normal users. Please try again.',
            ),
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }, searchTerm.trim() ? 250 : 0)

    return () => {
      clearTimeout(timeoutId)
      controller.abort()
    }
  }, [pageNumber, pageSize, searchTerm])

  return { userPage, error, isLoading }
}
