import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Requests from '../pages/student/Requests'
import { jsonResponse, loginAs, renderWithProviders } from './helpers'

const SAMPLE = [
  {
    id: 'REQ-1',
    studentName: 'Arjun Sharma',
    category: 'Medical Leave',
    dates: 'Aug 24',
    reason: 'Viral fever',
    status: 'PENDING',
    dateSubmitted: '22 August 2026',
  },
]

describe('Requests page (REST API)', () => {
  it('shows loading, then the requests from the server', async () => {
    loginAs('student', 'Arjun Sharma')
    vi.stubGlobal('fetch', vi.fn(() => jsonResponse(SAMPLE)))

    renderWithProviders(<Requests />)

    expect(screen.getByText('⏳ Loading your requests...')).toBeInTheDocument()
    expect(await screen.findByText('Viral fever')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Withdraw' })).toBeInTheDocument()
  })

  it('shows an error with Try Again when the server is down, and Try Again works', async () => {
    loginAs('student', 'Arjun Sharma')
    const fakeFetch = vi
      .fn()
      .mockImplementationOnce(() => Promise.reject(new TypeError('Failed to fetch')))
      .mockImplementation(() => jsonResponse(SAMPLE))
    vi.stubGlobal('fetch', fakeFetch)
    const user = userEvent.setup()

    renderWithProviders(<Requests />)

    expect(await screen.findByRole('alert')).toHaveTextContent('Could not reach the server')
    await user.click(screen.getByRole('button', { name: 'Try Again' }))
    expect(await screen.findByText('Viral fever')).toBeInTheDocument()
  })

  it('does not send an incomplete form to the server', async () => {
    loginAs('student', 'Arjun Sharma')
    const fakeFetch = vi.fn(() => jsonResponse(SAMPLE))
    vi.stubGlobal('fetch', fakeFetch)
    const user = userEvent.setup()

    renderWithProviders(<Requests />)
    await screen.findByText('Viral fever')
    await user.click(screen.getByRole('button', { name: /Submit Application/ }))

    expect(screen.getByText('Please fill in both dates and reason details.')).toBeInTheDocument()
    expect(fakeFetch).toHaveBeenCalledTimes(1) // only the first GET, no POST
  })
})
