import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

// Demo logins filled in when you open each tab (same as the old page)
const DEMO = {
  student: { username: 'Arjun Sharma', password: 'password123' },
  admin: { username: 'Dr. Rajesh Kumar', password: 'admin123' },
}

const EMPTY_SIGNUP = { role: 'student', name: '', username: '', id: '', password: '' }

const ACTIVE_TAB =
  'flex-1 py-2 font-bold uppercase text-sm border-2 border-on-surface bg-primary text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all'
const INACTIVE_TAB =
  'flex-1 py-2 font-bold uppercase text-sm border-2 border-transparent hover:border-on-surface text-on-surface transition-all'

export default function Login() {
  const { user, login, signup, logout } = useAuth()
  const showToast = useToast()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  // ?mode=signup opens the sign-up form, ?role=admin opens the admin login
  const [mode, setMode] = useState(searchParams.get('mode') === 'signup' ? 'signup' : 'signin')
  const [tab, setTab] = useState(searchParams.get('role') === 'admin' ? 'admin' : 'student')

  // Controlled form fields
  const [username, setUsername] = useState(DEMO[tab].username)
  const [password, setPassword] = useState(DEMO[tab].password)
  const [signupForm, setSignupForm] = useState(EMPTY_SIGNUP)
  const [error, setError] = useState('')

  // useRef gives us the real <input> so we can put the cursor in it
  const firstInputRef = useRef(null)

  // Whenever the form changes (tab or sign in / sign up), focus its first box
  useEffect(() => {
    firstInputRef.current?.focus()
  }, [tab, mode])

  function switchTab(newTab) {
    setTab(newTab)
    setUsername(DEMO[newTab].username)
    setPassword(DEMO[newTab].password)
    setError('')
  }

  function switchMode(newMode) {
    setMode(newMode)
    setError('')
  }

  // Show a problem both under the form and as a toast
  function fail(message, type = 'warning', title = 'MISSING INPUT') {
    setError(message)
    showToast(message, type, title)
  }

  function handleLogin(event) {
    event.preventDefault()

    if (!username.trim()) {
      return fail(tab === 'admin' ? 'Please enter your faculty/admin username.' : 'Please enter your student username or roll number.')
    }
    if (!password) {
      return fail(tab === 'admin' ? 'Please enter your admin password.' : 'Please enter your account password.')
    }

    const result = login(tab, username, password)
    if (!result.ok) {
      return fail(result.message, 'error', 'AUTHENTICATION FAILED')
    }

    showToast(result.message, 'success', tab === 'admin' ? 'ADMIN AUTHORIZED' : 'LOGIN SUCCESS')
    navigate(tab === 'admin' ? '/admin' : '/student')
  }

  // One change handler for every sign-up field: uses the input's "name"
  function handleSignupChange(event) {
    const { name, value } = event.target
    setSignupForm({ ...signupForm, [name]: value })
  }

  function handleSignup(event) {
    event.preventDefault()

    if (!signupForm.name.trim()) return fail('Please enter your full name.')
    if (!signupForm.username.trim()) return fail('Please choose a username.')
    if (signupForm.password.length < 4) return fail('Please enter a password (min 4 characters).')

    const result = signup(signupForm)
    if (!result.ok) {
      return fail(result.message, 'error', 'ALREADY REGISTERED')
    }

    showToast(result.message, 'success', 'REGISTRATION SUCCESS')
    navigate(signupForm.role === 'admin' ? '/admin' : '/student')
  }

  function handleExit() {
    logout()
    showToast('👋 Session terminated. Successfully logged out.', 'info', 'LOGOUT')
  }

  const isAdmin = tab === 'admin'

  return (
    <main className="flex-grow flex flex-col items-center justify-center p-6 my-8">
      {/* Shown when someone is already logged in */}
      {user && (
        <div className="max-w-md w-full mb-4 pixel-card bg-surface-container-high border-2 border-primary">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="pixel-badge pixel-badge-gold text-xs">⚡ Active Session</span>
              <p className="text-sm font-bold mt-1">
                Signed in as <span className="text-primary font-bold">{user.name}</span> ({user.role.toUpperCase()})
              </p>
            </div>
            <div className="flex gap-2">
              <Link to={`/${user.role}`} className="btn-pixel text-xs py-1 px-3">
                Go to Portal &rarr;
              </Link>
              <button
                onClick={handleExit}
                className="btn-pixel btn-pixel-secondary text-xs py-1 px-2"
                style={{ background: '#ba1a1a', color: 'white' }}
              >
                Exit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sign In / Sign Up switcher */}
      <div className="flex max-w-md w-full mb-4 border-2 border-on-surface bg-surface-container shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-1 gap-1">
        <button type="button" className={mode === 'signin' ? ACTIVE_TAB : INACTIVE_TAB} onClick={() => switchMode('signin')}>
          🔑 Sign In
        </button>
        <button type="button" className={mode === 'signup' ? ACTIVE_TAB : INACTIVE_TAB} onClick={() => switchMode('signup')}>
          ✨ Sign Up
        </button>
      </div>

      {mode === 'signin' ? (
        // ---------- Sign in (student or admin) ----------
        <div className="pixel-card bg-surface max-w-md w-full">
          <div className="text-center mb-6 border-b-4 border-on-surface pb-4 flex flex-col items-center">
            <img src="/logo.png" alt="EduPixel Logo" className="w-48 md:w-56 mx-auto mb-3 object-contain" />
            {isAdmin ? (
              <span className="pixel-badge pixel-badge-blue mb-2">🛡️ Admin Portal</span>
            ) : (
              <span className="pixel-badge mb-2">🎓 Student Portal</span>
            )}
            <p className="text-on-surface-variant text-sm mt-1">
              {isAdmin ? 'Faculty & Guildmaster credentials required.' : 'Sign in to your student account.'}
            </p>
            <div className="mt-2 text-xs font-mono bg-surface-container-highest px-3 py-1 border border-on-surface">
              Demo {isAdmin ? 'Admin' : 'Student'}: <strong>{DEMO[tab].username}</strong> | Key:{' '}
              <strong>{DEMO[tab].password}</strong>
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleLogin} noValidate>
            <div>
              <label htmlFor="login-username" className="block font-bold text-on-surface uppercase text-sm">
                {isAdmin ? 'Admin Username' : 'Username or Roll'}
              </label>
              <input
                ref={firstInputRef}
                type="text"
                id="login-username"
                className="pixel-input"
                placeholder={isAdmin ? 'e.g. Dr. Rajesh Kumar' : 'e.g. Arjun Sharma or 23BCS101'}
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block font-bold text-on-surface uppercase text-sm">
                {isAdmin ? 'Admin Password' : 'Password'}
              </label>
              <input
                type="password"
                id="login-password"
                className="pixel-input"
                placeholder="••••••••"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <p className="text-sm font-bold" style={{ color: '#ba1a1a' }} role="alert">
                {error}
              </p>
            )}

            <button type="submit" className={isAdmin ? 'btn-pixel btn-pixel-secondary w-full py-3 text-xl' : 'btn-pixel w-full py-3 text-xl'}>
              {isAdmin ? 'Sign In to Admin Portal' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t-2 border-on-surface space-y-2 text-center">
            <button
              type="button"
              className={isAdmin ? 'btn-pixel w-full text-sm' : 'btn-pixel btn-pixel-secondary w-full text-sm'}
              onClick={() => switchTab(isAdmin ? 'student' : 'admin')}
            >
              {isAdmin ? '🎓 Switch to Student Login' : '🛡️ Switch to Admin Login'}
            </button>
            <p className="text-xs text-on-surface-variant pt-2">
              Need an account?{' '}
              <button type="button" onClick={() => switchMode('signup')} className="font-bold underline text-primary">
                Create one here
              </button>
            </p>
          </div>
        </div>
      ) : (
        // ---------- Sign up ----------
        <div className="pixel-card bg-surface max-w-md w-full">
          <div className="text-center mb-6 border-b-4 border-on-surface pb-4 flex flex-col items-center">
            <img src="/logo.png" alt="EduPixel Logo" className="w-48 md:w-56 mx-auto mb-3 object-contain" />
            <span className="pixel-badge pixel-badge-gold mb-2">✨ Quick Registration</span>
            <p className="text-on-surface-variant text-sm mt-1">Create an account and start a session instantly.</p>
          </div>

          <form className="space-y-4" onSubmit={handleSignup} noValidate>
            <fieldset>
              <legend className="block font-bold text-on-surface uppercase text-xs mb-1">Select Role</legend>
              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center gap-2 p-2 border-2 border-on-surface bg-surface-container cursor-pointer font-bold text-sm">
                  <input
                    type="radio"
                    name="role"
                    value="student"
                    checked={signupForm.role === 'student'}
                    onChange={handleSignupChange}
                  />
                  🎓 Student
                </label>
                <label className="flex items-center gap-2 p-2 border-2 border-on-surface bg-surface-container cursor-pointer font-bold text-sm">
                  <input
                    type="radio"
                    name="role"
                    value="admin"
                    checked={signupForm.role === 'admin'}
                    onChange={handleSignupChange}
                  />
                  🛡️ Faculty / Admin
                </label>
              </div>
            </fieldset>

            <div>
              <label htmlFor="signup-name" className="block font-bold text-on-surface uppercase text-sm">
                Full Name
              </label>
              <input
                ref={firstInputRef}
                type="text"
                id="signup-name"
                name="name"
                className="pixel-input"
                placeholder="e.g. Maya Patel"
                autoComplete="name"
                value={signupForm.name}
                onChange={handleSignupChange}
              />
            </div>

            <div>
              <label htmlFor="signup-username" className="block font-bold text-on-surface uppercase text-sm">
                Username
              </label>
              <input
                type="text"
                id="signup-username"
                name="username"
                className="pixel-input"
                placeholder="e.g. mayap"
                autoComplete="username"
                value={signupForm.username}
                onChange={handleSignupChange}
              />
            </div>

            <div>
              <label htmlFor="signup-id" className="block font-bold text-on-surface uppercase text-sm">
                {signupForm.role === 'admin' ? 'Faculty / Employee ID' : 'Roll Number'}
              </label>
              <input
                type="text"
                id="signup-id"
                name="id"
                className="pixel-input"
                placeholder={signupForm.role === 'admin' ? 'e.g. FAC-105' : 'e.g. 23BCS205'}
                value={signupForm.id}
                onChange={handleSignupChange}
              />
            </div>

            <div>
              <label htmlFor="signup-password" className="block font-bold text-on-surface uppercase text-sm">
                Password
              </label>
              <input
                type="password"
                id="signup-password"
                name="password"
                className="pixel-input"
                placeholder="••••••••"
                autoComplete="new-password"
                value={signupForm.password}
                onChange={handleSignupChange}
              />
            </div>

            {error && (
              <p className="text-sm font-bold" style={{ color: '#ba1a1a' }} role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="btn-pixel w-full py-3 text-xl bg-primary text-white">
              Register &amp; Sign In
            </button>
          </form>

          <div className="mt-6 pt-4 border-t-2 border-on-surface text-center">
            <button type="button" className="text-sm font-bold underline hover:opacity-80" onClick={() => switchMode('signin')}>
              Already registered? Back to Sign In &rarr;
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
