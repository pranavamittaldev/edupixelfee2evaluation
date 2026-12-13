// Runs before every test file
import '@testing-library/jest-dom/vitest' // adds checks like toBeInTheDocument()
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

afterEach(() => {
  cleanup() // remove what the test rendered
  localStorage.clear()
  sessionStorage.clear()
  vi.unstubAllGlobals() // undo any fake fetch
  vi.restoreAllMocks() // undo any spyOn
})
