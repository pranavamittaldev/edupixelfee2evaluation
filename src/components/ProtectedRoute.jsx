import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Guards a group of routes. role is 'student' or 'admin'.
// If the right user is logged in, <Outlet /> shows the child page.
export default function ProtectedRoute({ role }) {
  const { user } = useAuth()

  // Not logged in -> go to the login page
  if (!user) return <Navigate to="/login" replace />

  // Logged in, but it's the other portal -> go to your own dashboard
  if (user.role !== role) return <Navigate to={`/${user.role}`} replace />

  return <Outlet />
}
