import { NavLink } from 'react-router-dom'
import { ADMIN_TABS, STUDENT_TABS } from '../data/navLinks'

// Fixed tab bar at the bottom of the screen on phones
export default function MobileBottomBar({ role }) {
  const tabs = role === 'admin' ? ADMIN_TABS : STUDENT_TABS

  return (
    <nav className="mobile-bottom-bar">
      {tabs.map((tab) => (
        <NavLink key={tab.to} to={tab.to} end={tab.end} className="mobile-bottom-tab">
          <span className="material-symbols-outlined">{tab.icon}</span>
          <span>{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
