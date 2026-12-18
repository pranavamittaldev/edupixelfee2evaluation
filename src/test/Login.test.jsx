import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Login from '../pages/Login'
import { renderWithProviders } from './helpers'

function renderLogin() {
  return renderWithProviders(
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/student" element={<p>Student home</p>} />
    </Routes>,
    '/login',
  )
}

describe('Login page', () => {
  it('shows an error when the username is empty', async () => {
    const user = userEvent.setup()
    renderLogin()

    await user.clear(screen.getByLabelText(/username/i))
    await user.click(screen.getByRole('button', { name: 'Sign In' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Please enter your student username or roll number.')
  })

  it('shows an error for a wrong password', async () => {
    const user = userEvent.setup()
    renderLogin()

    await user.clear(screen.getByLabelText(/password/i))
    await user.type(screen.getByLabelText(/password/i), 'wrong-password')
    await user.click(screen.getByRole('button', { name: 'Sign In' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Incorrect password')
  })

  it('does not log in an unknown username', async () => {
    const user = userEvent.setup()
    renderLogin()

    await user.clear(screen.getByLabelText(/username/i))
    await user.type(screen.getByLabelText(/username/i), 'Random Person')
    await user.click(screen.getByRole('button', { name: 'Sign In' }))

    expect(screen.getByRole('alert')).toHaveTextContent('No student account found')
    expect(screen.queryByText('Student home')).not.toBeInTheDocument()
  })

  it('logs in with the demo account and opens the student portal', async () => {
    const user = userEvent.setup()
    renderLogin()

    // The demo username and password are already filled in
    await user.click(screen.getByRole('button', { name: 'Sign In' }))

    expect(screen.getByText('Student home')).toBeInTheDocument()
  })
})
