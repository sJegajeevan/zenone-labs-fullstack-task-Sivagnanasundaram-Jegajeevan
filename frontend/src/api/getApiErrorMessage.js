import axios from 'axios'

export function getApiErrorMessage(error, fallback) {
  if (!axios.isAxiosError(error)) {
    return fallback
  }

  const data = error.response?.data
  if (typeof data?.message === 'string') {
    return data.message
  }
  if (typeof data?.detail === 'string') {
    return data.detail
  }
  if (typeof data?.title === 'string') {
    return data.title
  }

  if (data?.errors && typeof data.errors === 'object') {
    const validationMessage = Object.values(data.errors)
      .flat()
      .find((message) => typeof message === 'string')
    if (validationMessage) {
      return validationMessage
    }
  }

  if (error.code === 'ERR_NETWORK') {
    return 'Could not connect to ZenTask. Check that the API is running and try again.'
  }

  return fallback
}
