import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

// Each step of the loading bar: percent, message, and when it happens (ms)
const STEPS = [
  { pct: 20, text: 'Welcome to EduPixel', delay: 500 },
  { pct: 45, text: 'Organizing your academic journey...', delay: 1400 },
  { pct: 89, text: 'Everything is almost ready...', delay: 2500 },
  { pct: 100, text: 'Your journey continues here.', delay: 3500 },
]

// Splash screen: fills the bar, then goes to the home page
export default function Loading() {
  const navigate = useNavigate()
  const [percent, setPercent] = useState(0)
  const [message, setMessage] = useState('Welcome to EduPixel')

  useEffect(() => {
    const timers = STEPS.map((step) =>
      setTimeout(() => {
        setPercent(step.pct)
        setMessage(step.text)
      }, step.delay),
    )
    timers.push(setTimeout(() => navigate('/'), 4400))

    // Cleanup: if the user leaves early, stop all the timers
    return () => timers.forEach(clearTimeout)
  }, [navigate])

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center p-6 hero-bg-gradient text-center">
      <div className="loading-card max-w-lg w-full p-8 rounded-2xl text-center">
        <div className="flex flex-col items-center justify-center gap-1 mb-6">
          <img src="/logo.png" alt="EduPixel Logo" className="w-40 md:w-48 h-auto object-contain animate-pixel-bounce" />
          <span className="brand-logo-text text-4xl uppercase flex items-center mt-2">
            <span style={{ color: '#366a19' }}>EDU</span>
            <span style={{ color: '#365e9f' }}>PIXEL</span>
          </span>
        </div>

        <div className="flex justify-between items-center mb-3 px-1">
          <span className="font-mono text-xs font-bold text-on-surface-variant uppercase tracking-wider flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-primary animate-ping"></span>
            <span>Academy System Loading</span>
          </span>
          <span className="font-mono text-xl font-extrabold text-primary bg-surface border-2 border-on-surface px-3 py-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded">
            {percent}%
          </span>
        </div>

        <div className="progress-container mb-6">
          <div className="progress-bar-fill" style={{ width: `${percent}%` }}></div>
        </div>

        <div className="loading-subtext bg-surface-container-high border-2 border-on-surface p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
          {message}
        </div>
      </div>
    </div>
  )
}
