// Read a JSON value from localStorage. If it is missing or broken, use the fallback.
export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

const DEFAULT_ACTIVITIES = [
  { action: 'Portal Initialized', details: 'Database synced with local storage', user: 'System', time: 'Just now' },
  { action: 'Timetable Published', details: 'Fall 2026 schedule made live for CSE 3rd Sem', user: 'Dr. Rajesh Kumar', time: '10:00 AM, 24 Aug' },
  { action: 'Hostel Inspection', details: 'Block B water supply checks completed', user: 'Hostel Warden', time: '09:15 AM, 24 Aug' },
]

export function getActivities() {
  return readJSON('edupixel_activities', DEFAULT_ACTIVITIES)
}

// Add an entry to the admin "Activity Log" page (keeps the newest 30)
export function logActivity(action, details, user) {
  const now = new Date()
  const time =
    now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) +
    ', ' +
    now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

  const activities = [{ action, details, user, time }, ...getActivities()]
  writeJSON('edupixel_activities', activities.slice(0, 30))
}
