import { createContext, useContext, useState } from 'react'
import { DEFAULT_ACCOUNTS } from '../data/accounts'
import { logActivity } from '../utils/storage'

const AuthContext = createContext(null)

// ---- helpers that talk to browser storage (same keys as the old auth.js) ----

function getItem(key) {
  return sessionStorage.getItem(key) || localStorage.getItem(key)
}

// Demo accounts + any accounts created with "Sign Up"
function getAccounts() {
  try {
    const saved = JSON.parse(getItem('edupixel_users')) || {}
    return { ...DEFAULT_ACCOUNTS, ...saved }
  } catch {
    return { ...DEFAULT_ACCOUNTS }
  }
}

function saveAccounts(accounts) {
  sessionStorage.setItem('edupixel_users', JSON.stringify(accounts))
  localStorage.setItem('edupixel_users', JSON.stringify(accounts))
}

// Who is logged in right now? (null when nobody is)
function readSavedUser() {
  const role = getItem('userRole')
  if (!role) return null
  try {
    return JSON.parse(getItem('edupixel_current_user')) || DEFAULT_ACCOUNTS[role]
  } catch {
    return DEFAULT_ACCOUNTS[role]
  }
}

function saveSession(user) {
  for (const storage of [sessionStorage, localStorage]) {
    storage.setItem('userRole', user.role)
    storage.setItem('username', user.name)
    storage.setItem('edupixel_current_user', JSON.stringify(user))
    storage.setItem('edupixel_login_time', new Date().toISOString())
  }
}

function clearSession() {
  for (const storage of [sessionStorage, localStorage]) {
    storage.removeItem('userRole')
    storage.removeItem('username')
    storage.removeItem('edupixel_current_user')
    storage.removeItem('edupixel_login_time')
  }
}

// ---- the provider that every page can read from ----

export function AuthProvider({ children }) {
  // Read storage in the initial value, so a page refresh keeps you logged in
  const [user, setUser] = useState(readSavedUser)
  const role = user ? user.role : null

  // role is 'student' or 'admin'. Returns { ok, message }.
  function login(loginRole, username, password) {
    const query = username.trim().toLowerCase()
    const accounts = Object.values(getAccounts())

    let match = accounts.find(
      (acc) =>
        acc.role === loginRole &&
        [acc.username, acc.name, acc.roll, acc.empId].some((v) => v && v.toLowerCase() === query),
    )

    const defaultPassword = loginRole === 'admin' ? 'admin123' : 'password123'

    if (match) {
      if (password !== match.password && password !== defaultPassword) {
        return {
          ok: false,
          message:
            loginRole === 'admin'
              ? '⚠️ Invalid faculty password! (Default: admin123)'
              : '⚠️ Incorrect password! (Default: password123)',
        }
      }
    } else {
      // Like the old site: an unknown name gets a demo profile with that name
      const randomId = Math.floor(100 + Math.random() * 900)
      match = { ...DEFAULT_ACCOUNTS[loginRole], username: username.trim(), name: username.trim() }
      if (loginRole === 'admin') match.empId = 'FAC-' + randomId
      else match.roll = '23BCS' + randomId
    }

    const activeUser = { ...match, loginTime: new Date().toISOString() }
    saveSession(activeUser)
    setUser(activeUser)
    logActivity(
      loginRole === 'admin' ? 'Faculty Logged In' : 'Student Logged In',
      `${activeUser.name} logged in to the ${loginRole === 'admin' ? 'Admin Console' : 'Student Portal'}`,
      activeUser.name,
    )
    return {
      ok: true,
      message:
        loginRole === 'admin'
          ? `🛡️ Guildmaster verified! Welcome, ${activeUser.name}.`
          : `🎮 Welcome back, ${activeUser.name}!`,
    }
  }

  // form = { role, name, username, id, password }. Returns { ok, message }.
  function signup(form) {
    const accounts = getAccounts()
    const key = form.username.trim().toLowerCase()

    const taken = Object.values(accounts).some((acc) => acc.username && acc.username.toLowerCase() === key)
    if (taken) {
      return { ok: false, message: `⚠️ Username "${form.username}" is already taken! Try another username or sign in.` }
    }

    const randomId = Math.floor(100 + Math.random() * 900)
    const base = {
      username: form.username.trim(),
      password: form.password,
      role: form.role,
      name: form.name.trim(),
      email: `${key}@edupixel.edu`,
    }
    const newUser =
      form.role === 'admin'
        ? {
            ...base,
            empId: form.id.trim() || `FAC-${randomId}`,
            designation: 'Assistant Professor',
            department: 'Computer Science & Engineering',
            office: 'Academic Block 3, Room 102',
          }
        : {
            ...base,
            roll: form.id.trim() || `23BCS${randomId}`,
            section: '10-A',
            program: 'B.Tech Computer Science & Engineering',
            semester: '3rd Semester',
            room: 'Block B — Room 202',
            attendance: '94.2%',
            cgpa: '8.80',
          }

    saveAccounts({ ...accounts, [key]: newUser })
    saveSession(newUser)
    setUser(newUser)
    logActivity('New Account Created', `${newUser.name} registered as a new ${form.role}`, newUser.name)
    return { ok: true, message: `🎉 Welcome to EduPixel, ${newUser.name}!` }
  }

  function logout() {
    clearSession()
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, role, login, signup, logout }}>{children}</AuthContext.Provider>
}

// Any component can call useAuth() to get the logged-in user
export function useAuth() {
  return useContext(AuthContext)
}
