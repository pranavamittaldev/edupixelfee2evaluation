import { createContext, useCallback, useContext, useState } from 'react'
import { playSound } from '../utils/sound'

const ToastContext = createContext(null)

const ICONS = { success: '🎮', error: '👾', info: '📜', warning: '⚡' }
const TITLES = {
  success: 'QUEST COMPLETE / SUCCESS',
  error: 'ACTION FAILED / ERROR',
  info: 'EDUPIXEL SYSTEM NOTICE',
  warning: 'WARNING ALERT',
}
const DURATION = 3500

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  function removeToast(id) {
    setToasts((list) => list.filter((t) => t.id !== id))
  }

  // useCallback keeps the same function between renders, so pages that
  // use showToast inside useEffect don't re-run their effect every render
  const showToast = useCallback((message, type = 'info', title) => {
    const id = Date.now() + Math.random()
    playSound(type === 'error' ? 'error' : type === 'success' ? 'success' : 'click')
    setToasts((list) => [...list, { id, message, type, title: title || TITLES[type] }])
    setTimeout(() => removeToast(id), DURATION)
  }, [])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div id="pixel-toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`pixel-toast pixel-toast-${toast.type}`}>
            <div className="pixel-toast-icon">{ICONS[toast.type]}</div>
            <div className="pixel-toast-body">
              <div className="pixel-toast-title">{toast.title}</div>
              <div className="pixel-toast-message">{toast.message}</div>
            </div>
            <button className="pixel-toast-close" onClick={() => removeToast(toast.id)} aria-label="Close">
              ✕
            </button>
            <div className="pixel-toast-progress" style={{ animationDuration: `${DURATION}ms` }}></div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

// Any component can call useToast() to get the showToast(message, type, title) function
export function useToast() {
  return useContext(ToastContext)
}
