import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import { ToastProvider } from '../context/ToastContext'

// Render a component the way main.jsx does, starting at the given address
export function renderWithProviders(ui, route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ToastProvider>
        <AuthProvider>{ui}</AuthProvider>
      </ToastProvider>
    </MemoryRouter>,
  )
}

// Pretend someone is already logged in (AuthProvider reads this when it starts)
export function loginAs(role, name) {
  sessionStorage.setItem('userRole', role)
  sessionStorage.setItem('edupixel_current_user', JSON.stringify({ role, name, username: name }))
}

// A fake fetch() answer
export function jsonResponse(data, status = 200) {
  return Promise.resolve({ ok: status < 400, status, json: () => Promise.resolve(data) })
}
