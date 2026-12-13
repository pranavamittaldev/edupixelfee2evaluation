import { useEffect, useState } from 'react'

// Turn an HTTP status (or a network failure) into a message a person can understand
function friendlyError(status) {
  if (status === 404) return 'Nothing was found (error 404).'
  if (status === 403 || status === 429) return 'Too many requests right now. Wait a minute and try again.'
  return `The server replied with error ${status}.`
}

// Custom hook: GET some JSON from a URL.
// Gives back the data plus the three states every page shows: loading, error and (via data) success.
// Pass null as the url to wait (for example until the user types a search).
export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(Boolean(url))
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0) // changing this number fetches again (Retry button)

  useEffect(() => {
    if (!url) return

    // AbortController cancels the request if the user leaves the page first
    const controller = new AbortController()

    async function load() {
      setLoading(true)
      setError('')
      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error(friendlyError(response.status))
        const json = await response.json()
        setData(json)
      } catch (err) {
        if (err.name === 'AbortError') return
        // fetch itself throws a TypeError when the server cannot be reached at all
        setError(err instanceof TypeError ? 'Could not reach the server. Check your connection.' : err.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    load()
    return () => controller.abort() // cleanup
  }, [url, attempt])

  function retry() {
    setAttempt(attempt + 1)
  }

  return { data, setData, loading, error, retry }
}
