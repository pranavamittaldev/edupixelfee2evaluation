import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useAuth } from '../../context/AuthContext'

const GOLD = { backgroundColor: '#d4a73e' }
const RED = { backgroundColor: '#ba1a1a' }

// The 15 module cards. color = text colour class for the title and link.
const MODULES = [
  { to: '/student/academic-profile', icon: '🎓', iconClass: 'bg-primary text-white', color: 'text-primary', title: 'Academic Profile', text: 'Personal Info, Academic History, Program Details, & Achievements.', link: 'Inspect Profile' },
  { to: '/student/academics', icon: '📚', iconClass: 'bg-secondary text-white', color: 'text-secondary', title: 'Academics Hub', text: 'My Subjects, Timetable, Assignments, Exams, & Results.', link: 'View Academics' },
  { to: '/student/attendance', icon: '🕐', iconClass: 'bg-primary-container text-white', color: 'text-primary', title: 'Attendance', badge: '91% Overall', badgeClass: 'pixel-badge', text: 'Overall & Subject-wise attendance breakdown.', link: 'Attendance Matrix' },
  { to: '/student/fees', icon: '💰', iconClass: 'bg-gold-accent text-on-bg', iconStyle: GOLD, color: 'text-on-bg', title: 'Fees & Payments', badge: 'Clear', badgeClass: 'pixel-badge pixel-badge-gold', text: 'Fee details, payment history, pending fees, & receipts.', link: 'View Treasury' },
  { to: '/student/documents', icon: '📄', iconClass: 'bg-secondary text-white', color: 'text-secondary', title: 'Documents Vault', text: 'My Documents, Upload Credentials, & Verification Status.', link: 'Documents Vault' },
  { to: '/student/requests', icon: '📝', iconClass: 'bg-tertiary text-white', color: 'text-tertiary', title: 'Requests & Forms', text: 'Apply for Certificates, Medical Leaves, & Profile Updates.', link: 'Apply Form' },
  { to: '/student/circulars', icon: '📢', iconClass: 'bg-error text-white', iconStyle: RED, color: 'text-on-surface', linkColor: 'text-error', title: 'Announcements', text: 'Campus circulars, exam notices, & guild news.', link: 'Notice Board' },
  { to: '/student/calendar', icon: '📅', iconClass: 'bg-gold-accent text-on-bg', iconStyle: GOLD, color: 'text-on-bg', title: 'Calendar & Events', text: 'Semester timeline, exam dates, & holiday schedules.', link: 'Event Timeline' },
  { to: '/student/certificates', icon: '🏆', iconClass: 'bg-primary text-white', color: 'text-primary', title: 'Achievements', text: 'Academic, Sports, Coding Competitions, & Certificates.', link: 'Trophies & Badges' },
  { to: '/student/campus', icon: '🏫', iconClass: 'bg-secondary text-white', color: 'text-secondary', title: 'Campus Life', text: 'Clubs & Societies, Cultural Events, & Workshops.', link: 'Clubs & Events' },
  { to: '/student/career', icon: '💼', iconClass: 'bg-tertiary text-white', color: 'text-tertiary', title: 'Career & Jobs', text: 'Placements, Internships, & Job Opportunities.', link: 'Career Hub' },
  { to: '/student/library', icon: '📖', iconClass: 'bg-primary-container text-white', color: 'text-primary', title: 'Academy Library', text: 'Search Books, Issued Books, Due Dates, & Fines.', link: 'Library Catalog' },
  { to: '/student/transport', icon: '🚌', iconClass: 'bg-secondary-container text-white', color: 'text-secondary', title: 'Transport', text: 'Bus Details, Route Maps, & Pass Renewals.', link: 'Bus Routes' },
  { to: '/student/hostel', icon: '🍽️', iconClass: 'bg-gold-accent text-on-bg', iconStyle: GOLD, color: 'text-on-bg', title: 'Hostel & Mess', text: 'Hostel Room, Weekly Mess Menu, & Complaints.', link: 'Hostel Desk' },
  { to: '/student/support', icon: '💬', iconClass: 'bg-error text-white', iconStyle: RED, color: 'text-on-surface', linkColor: 'text-error', title: 'Help & Support', text: 'Raise Complaints, Support Tickets, & FAQs.', link: 'Support Desk' },
]

// "Arjun Sharma" -> "AS"
function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .substring(0, 2)
}

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <>
      <PageBanner
        badge="Level 3 Scholar"
        title={`Welcome Back, ${user.name}!`}
        subtitle="Central Student Portal — access your academics, fees, documents, career drives, and campus life."
      >
        <div className="flex gap-3">
          <Link to="/student/academic-profile" className="btn-pixel">
            🎓 Academic Profile
          </Link>
          <Link to="/student/settings" className="btn-pixel btn-pixel-secondary">
            ⚙️ Settings
          </Link>
        </div>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Identity card */}
        <div className="pixel-card bg-surface-container-low flex flex-col md:flex-row gap-6 items-center">
          <div className="w-20 h-20 bg-primary text-white text-3xl font-bold flex items-center justify-center pixel-border shrink-0">
            {getInitials(user.name) || 'AS'}
          </div>
          <div className="flex-grow text-center md:text-left space-y-1">
            <h2 className="text-3xl font-bold text-on-surface">{user.name}</h2>
            <p className="text-secondary font-bold font-mono">B.Tech CSE — 3rd Semester (Roll No: {user.roll})</p>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start pt-1">
              <span className="pixel-badge text-xs">Status: Active</span>
              <span className="pixel-badge pixel-badge-gold text-xs">CGPA: 8.5 / 10.0</span>
              <span className="pixel-badge pixel-badge-blue text-xs">Attendance: 91%</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Link to="/student/requests" className="btn-pixel text-xs py-2">
              Apply Leave
            </Link>
            <Link to="/student/fees" className="btn-pixel btn-pixel-secondary text-xs py-2">
              Pay Fees
            </Link>
          </div>
        </div>

        {/* Module cards */}
        <div>
          <h2 className="text-3xl font-bold text-primary uppercase mb-4 border-b-4 border-on-surface pb-2">
            🎮 Student Portal Modules
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MODULES.map((m) => (
              <Link
                key={m.to}
                to={m.to}
                className="pixel-card bg-surface-container-lowest hover:-translate-y-2 transition-transform flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-14 h-14 ${m.iconClass} text-3xl flex items-center justify-center mb-3 pixel-border`}
                    style={m.iconStyle}
                  >
                    {m.icon}
                  </div>
                  {m.badge ? (
                    <div className="flex justify-between items-center mb-1">
                      <h3 className={`text-2xl font-bold ${m.color}`}>{m.title}</h3>
                      <span className={`${m.badgeClass} text-xs`}>{m.badge}</span>
                    </div>
                  ) : (
                    <h3 className={`text-2xl font-bold ${m.color} mb-1`}>{m.title}</h3>
                  )}
                  <p className="text-xs text-on-surface-variant">{m.text}</p>
                </div>
                <div className={`mt-4 text-xs font-mono font-bold ${m.linkColor || m.color}`}>{m.link} &rarr;</div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
