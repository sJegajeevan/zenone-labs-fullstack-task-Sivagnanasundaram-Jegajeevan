import { useEffect, useState } from 'react'
import { getAdminDashboardSummary } from '../api/adminApi'
import { getApiErrorMessage } from '../api/getApiErrorMessage'

export default function useAdminSummary() {
  const [summary, setSummary] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    async function loadSummary() {
      try {
        const result = await getAdminDashboardSummary({
          signal: controller.signal,
        })
        if (!controller.signal.aborted) {
          setSummary(result)
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(
            getApiErrorMessage(
              requestError,
              'Could not load the Admin dashboard. Please try again.',
            ),
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    void loadSummary()
    return () => controller.abort()
  }, [])

  return { summary, error, isLoading }
}
