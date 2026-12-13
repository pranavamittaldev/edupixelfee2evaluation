import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import ProtectedRoute from '../components/ProtectedRoute'
import { loginAs, renderWithProviders } from './helpers'

function renderAt(route) {
  return renderWithProviders(
    <Routes>
      <Route path="/login" element={<p>Login page</p>} />
      <Route path="/student" element={<ProtectedRoute role="student" />}>
        <Route index element={<p>Student home</p>} />
      </Route>
      <Route path="/admin" element={<ProtectedRoute role="admin" />}>
        <Route index element={<p>Admin home</p>} />
      </Route>
    </Routes>,
    route,
  )
}

describe('ProtectedRoute', () => {
  it('sends a visitor who is not logged in to the login page', () => {
    renderAt('/admin')
    expect(screen.getByText('Login page')).toBeInTheDocument()
  })

  it('sends a student who opens an admin page back to the student portal', () => {
    loginAs('student', 'Arjun Sharma')
    renderAt('/admin')
    expect(screen.getByText('Student home')).toBeInTheDocument()
  })

  it('lets an admin open the admin portal', () => {
    loginAs('admin', 'Dr. Rajesh Kumar')
    renderAt('/admin')
    expect(screen.getByText('Admin home')).toBeInTheDocument()
  })
})
