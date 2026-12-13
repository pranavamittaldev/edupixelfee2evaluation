import { Fragment } from 'react'
import { NavLink } from 'react-router-dom'
import { ADMIN_DRAWER, STUDENT_DRAWER } from '../data/navLinks'
import Logo from './Logo'

// Slide-out menu for phones. "open" comes from the Navbar's state.
export default function MobileDrawer({ role, open, onClose, onLogout }) {
  const links = role === 'admin' ? ADMIN_DRAWER : STUDENT_DRAWER

  // Close only when the dark area outside the drawer is clicked
  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div className={open ? 'mobile-drawer-backdrop active' : 'mobile-drawer-backdrop'} onClick={handleBackdropClick}>
      <div className="mobile-drawer-container">
        <div className="mobile-drawer-header">
          <div className="flex items-center gap-2">
            <Logo small />
          </div>
          <button className="mobile-drawer-close" onClick={onClose} aria-label="Close menu">
            ✕
          </button>
        </div>

        <div className="mobile-drawer-body">
          {links.map((link) => (
            <Fragment key={link.to}>
              {link.divider && <div className="mobile-drawer-divider"></div>}
              <NavLink to={link.to} end={link.end} className="mobile-drawer-link" onClick={onClose}>
                {link.label}
              </NavLink>
            </Fragment>
          ))}
          <div className="mobile-drawer-divider"></div>
          <a href="/" onClick={onLogout} className="mobile-drawer-link" style={{ color: '#ba1a1a' }}>
            🚪 Logout
          </a>
        </div>
      </div>
    </div>
  )
}
