// Links shown in the top navbar, the mobile drawer and the mobile bottom bar.
// "end: true" means the link is only "active" on that exact page.

export const STUDENT_NAV = [
  { to: '/student', label: 'Dashboard', end: true },
  { to: '/student/academic-profile', label: 'Academic Profile' },
  { to: '/student/academics', label: 'Academics' },
  { to: '/student/attendance', label: 'Attendance' },
  { to: '/student/fees', label: 'Fees' },
  { to: '/student/documents', label: 'Documents' },
  { to: '/student/requests', label: 'Requests' },
  { to: '/student/circulars', label: 'Announcements' },
  { to: '/student/career', label: 'Career & Campus' },
  { to: '/student/settings', label: '⚙️ Settings' },
]

export const ADMIN_NAV = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/profile', label: 'Profile' },
  { to: '/admin/classes', label: 'Attendance' },
  { to: '/admin/search', label: 'Search' },
  { to: '/admin/leaves', label: 'Leaves' },
  { to: '/admin/feedback', label: 'Feedback' },
  { to: '/admin/leaderboard', label: 'LeetCode Rank' },
  { to: '/admin/escalations', label: 'Escalate' },
  { to: '/admin/activity', label: 'Activity Log' },
]

// "divider: true" draws a line in the drawer before that link
export const STUDENT_DRAWER = [
  { to: '/student', label: '🎓 Dashboard', end: true },
  { to: '/student/academic-profile', label: '👤 Academic Profile' },
  { to: '/student/academics', label: '📖 Academic Details' },
  { to: '/student/attendance', label: '🕐 Attendance Details' },
  { to: '/student/fees', label: '💰 Fees & Payments' },
  { to: '/student/documents', label: '📄 Documents Vault' },
  { to: '/student/requests', label: '📝 Applications & Leaves' },
  { to: '/student/circulars', label: '📢 Announcements', divider: true },
  { to: '/student/career', label: '💼 Career & Jobs' },
  { to: '/student/support', label: '💬 Support & FAQs' },
  { to: '/student/settings', label: '⚙️ Settings', divider: true },
]

export const ADMIN_DRAWER = [
  { to: '/admin', label: '🛡️ Faculty Dashboard', end: true },
  { to: '/admin/profile', label: '👤 Faculty Profile' },
  { to: '/admin/classes', label: '🏫 Attendance Roster' },
  { to: '/admin/search', label: '🔍 Student Search' },
  { to: '/admin/leaves', label: '🩺 Approve Leaves' },
  { to: '/admin/feedback', label: '💬 Student Feedback' },
  { to: '/admin/leaderboard', label: '🏆 LeetCode Rank' },
  { to: '/admin/escalations', label: '🚨 Higher Authorities' },
  { to: '/admin/activity', label: '📜 Activity Edit Log' },
]

export const STUDENT_TABS = [
  { to: '/student', label: 'Home', icon: 'dashboard', end: true },
  { to: '/student/academics', label: 'Academics', icon: 'school' },
  { to: '/student/attendance', label: 'Attendance', icon: 'event_available' },
  { to: '/student/settings', label: 'Settings', icon: 'settings' },
]

export const ADMIN_TABS = [
  { to: '/admin', label: 'Admin', icon: 'admin_panel_settings', end: true },
  { to: '/admin/classes', label: 'Roster', icon: 'groups' },
  { to: '/admin/search', label: 'Search', icon: 'search' },
  { to: '/admin/leaves', label: 'Leaves', icon: 'medical_services' },
]
