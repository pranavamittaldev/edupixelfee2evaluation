import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Requests from '../pages/student/Requests'
import { loginAs, renderWithProviders } from './helpers'

describe('Requests page', () => {
  it('shows the starting requests when nothing is saved yet', () => {
    loginAs('student', 'Arjun Sharma')
    renderWithProviders(<Requests />)
    expect(screen.getByText('Viral Fever & Doctor Prescription')).toBeInTheDocument()
  })

  it('falls back to the starting requests when the saved data is broken', () => {
    loginAs('student', 'Arjun Sharma')
    localStorage.setItem('edupixel_requests', '{broken json')
    renderWithProviders(<Requests />)
    expect(screen.getByText('Viral Fever & Doctor Prescription')).toBeInTheDocument()
  })

  it('does not save an incomplete form', async () => {
    loginAs('student', 'Arjun Sharma')
    const user = userEvent.setup()
    renderWithProviders(<Requests />)

    await user.click(screen.getByRole('button', { name: /Submit Application/ }))

    expect(screen.getByText('Please fill in both dates and reason details.')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem('edupixel_requests'))).toHaveLength(4) // unchanged
  })

  it('adds a new request, saves it, and can withdraw it', async () => {
    loginAs('student', 'Arjun Sharma')
    vi.spyOn(window, 'confirm').mockReturnValue(true) // answer "OK" to "Withdraw request?"
    const user = userEvent.setup()
    renderWithProviders(<Requests />)

    await user.type(screen.getByLabelText(/Target Dates/i), 'Dec 20 - Dec 22')
    await user.type(screen.getByLabelText(/Reason/i), 'Family function')
    await user.click(screen.getByRole('button', { name: /Submit Application/ }))

    const newRow = screen.getByText('Family function').closest('tr')
    expect(JSON.parse(localStorage.getItem('edupixel_requests'))).toHaveLength(5)

    await user.click(within(newRow).getByRole('button', { name: 'Withdraw' }))
    expect(screen.queryByText('Family function')).not.toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem('edupixel_requests'))).toHaveLength(4)
  })
})
