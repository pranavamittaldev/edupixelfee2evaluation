import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { ADMIN_NAV, STUDENT_NAV } from '../data/navLinks'
import Logo from './Logo'
import MobileDrawer from './MobileDrawer'
import MobileBottomBar from './MobileBottomBar'

export default function Navbar() {
  const { role, logout } = useAuth()
  const showToast = useToast()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const links = role === 'admin' ? ADMIN_NAV : STUDENT_NAV

  function handleLogout(event) {
    event.preventDefault()
    setDrawerOpen(false)
    logout()
    showToast('👋 Session terminated. Successfully logged out.', 'info', 'LOGOUT')
    // No navigate() needed: on a protected page, ProtectedRoute now sees
    // "no user" and sends us to /login by itself.
  }

  return (
    <>
      <header className="flex justify-between items-center px-4 md:px-gutter py-3 w-full bg-surface border-b-4 border-on-surface shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sticky top-0 z-50 gap-4">
        <Link to="/" className="flex items-center gap-2 md:gap-3 hover:opacity-90 transition-opacity shrink-0">
          <Logo />
        </Link>

        {/* The nav is only shown after login, like the old site */}
        {role && (
          <>
            <nav className="flex gap-3 md:gap-4 flex-wrap justify-end">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => (isActive ? 'nav-active' : '')}
                >
                  {link.label}
                </NavLink>
              ))}
              <a href="/" onClick={handleLogout} className="nav-logout-btn">
                Logout
              </a>
            </nav>
            <button className="hamburger-btn" onClick={() => setDrawerOpen(true)} aria-label="Open menu">
              <span className="material-symbols-outlined text-2xl font-bold">menu</span>
            </button>
          </>
        )}
      </header>

      {role && (
        <>
          <MobileDrawer role={role} open={drawerOpen} onClose={() => setDrawerOpen(false)} onLogout={handleLogout} />
          <MobileBottomBar role={role} />
        </>
      )}
    </>
  )
}
