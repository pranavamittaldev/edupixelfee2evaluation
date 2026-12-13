import { useEffect, useState } from 'react'
import { readJSON, writeJSON } from '../utils/storage'

// Custom hook: works like useState, but the value is also saved in localStorage
// so it is still there after a page refresh.
export function useLocalStorage(key, initialValue) {
  // Read the saved value only once, on the first render
  const [value, setValue] = useState(() => readJSON(key, initialValue))

  // Save again every time the value changes
  useEffect(() => {
    writeJSON(key, value)
  }, [key, value])

  return [value, setValue]
}
