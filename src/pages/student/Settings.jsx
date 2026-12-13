import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useLocalStorage } from '../../hooks/useLocalStorage'

const EMPTY_PASSWORDS = { current: '', next: '', confirm: '' }

export default function Settings() {
  const { logout } = useAuth()
  const showToast = useToast()
  const [passwords, setPasswords] = useState(EMPTY_PASSWORDS)
  // The two switches are saved, so they stay the same after a refresh
  const [prefs, setPrefs] = useLocalStorage('edupixel_settings', { leaderboard: true, emails: true })

  function handlePasswordChange(event) {
    const { name, value } = event.target
    setPasswords({ ...passwords, [name]: value })
  }

  function updatePassword(event) {
    event.preventDefault()
    if (!passwords.current || !passwords.next || !passwords.confirm) {
      showToast('Please fill in all three password fields.', 'warning', 'INCOMPLETE FORM')
      return
    }
    if (passwords.next !== passwords.confirm) {
      showToast('⚠️ Passwords do not match! Please check and try again.', 'error', 'MISMATCH')
      return
    }
    showToast('✓ Account Password updated successfully!', 'success')
    setPasswords(EMPTY_PASSWORDS)
  }

  function togglePref(name) {
    setPrefs({ ...prefs, [name]: !prefs[name] })
    showToast('Preference saved.', 'success')
  }

  function handleLogout() {
    logout()
    showToast('You have been logged out.', 'info')
  }

  return (
    <>
      <PageBanner
        badge="Account & Preferences"
        badgeClass="pixel-badge pixel-badge-blue"
        title="Settings & Security"
        subtitle="Manage account settings, update password, adjust privacy toggles, and session logout."
      >
        <Link to="/student" className="btn-pixel">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Password Change Form Card */}
        <div className="pixel-card bg-surface-container-low max-w-2xl">
          <h3 className="text-2xl font-bold text-primary uppercase mb-4 border-b-2 border-on-surface pb-2">
            🔑 Update Account Password
          </h3>
          <form onSubmit={updatePassword} noValidate className="space-y-4">
            <div>
              <label htmlFor="curr-pass" className="block font-bold text-xs uppercase mb-1">
                Current Password
              </label>
              <input
                type="password"
                id="curr-pass"
                name="current"
                className="pixel-input mb-0"
                placeholder="••••••••"
                value={passwords.current}
                onChange={handlePasswordChange}
              />
            </div>

            <div>
              <label htmlFor="new-pass" className="block font-bold text-xs uppercase mb-1">
                New Password
              </label>
              <input
                type="password"
                id="new-pass"
                name="next"
                className="pixel-input mb-0"
                placeholder="••••••••"
                value={passwords.next}
                onChange={handlePasswordChange}
              />
            </div>

            <div>
              <label htmlFor="conf-pass" className="block font-bold text-xs uppercase mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                id="conf-pass"
                name="confirm"
                className="pixel-input mb-0"
                placeholder="••••••••"
                value={passwords.confirm}
                onChange={handlePasswordChange}
              />
            </div>

            <button type="submit" className="btn-pixel py-3 text-lg w-full">
              Update Account Password
            </button>
          </form>
        </div>

        {/* Privacy & Notification Toggles Card */}
        <div className="pixel-card bg-surface-container-lowest max-w-2xl">
          <h3 className="text-2xl font-bold text-secondary uppercase mb-4 border-b-2 border-on-surface pb-2">
            🛡️ Privacy & Preferences
          </h3>

          <div className="space-y-4 font-mono text-sm">
            <div className="flex justify-between items-center p-3 bg-surface border-2 border-on-surface">
              <div>
                <p className="font-bold text-on-surface">Public LeetCode Leaderboard Visibility</p>
                <p className="text-xs text-on-surface-variant">Show your coding stats on campus leaderboard</p>
              </div>
              <input
                type="checkbox"
                checked={prefs.leaderboard}
                aria-label="Public LeetCode Leaderboard Visibility"
                onChange={() => togglePref('leaderboard')}
                className="w-6 h-6 text-primary border-2 border-on-surface rounded-none"
              />
            </div>

            <div className="flex justify-between items-center p-3 bg-surface border-2 border-on-surface">
              <div>
                <p className="font-bold text-on-surface">Email Announcement Notifications</p>
                <p className="text-xs text-on-surface-variant">Receive circulars & exam alerts via email</p>
              </div>
              <input
                type="checkbox"
                checked={prefs.emails}
                aria-label="Email Announcement Notifications"
                onChange={() => togglePref('emails')}
                className="w-6 h-6 text-primary border-2 border-on-surface rounded-none"
              />
            </div>
          </div>

          <div className="mt-6 pt-4 border-t-2 border-on-surface">
            <button
              onClick={handleLogout}
              className="btn-pixel bg-error text-white py-3 text-lg w-full"
              style={{ backgroundColor: '#ba1a1a' }}
            >
              🚪 Logout of Student Portal Session
            </button>
          </div>
        </div>
      </main>
    </>
  )
}
