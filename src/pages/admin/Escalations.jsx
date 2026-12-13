import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useToast } from '../../context/ToastContext'

const AUTHORITIES = [
  {
    name: 'Dr. V. K. Mehta',
    role: 'Principal & Vice Chancellor',
    icon: '👑',
    iconClass: 'bg-gold-accent text-on-bg',
    iconStyle: { backgroundColor: '#d4a73e' },
    badgeClass: 'pixel-badge pixel-badge-gold',
    office: 'Executive Wing Room 101',
    email: 'principal@edupixel.edu',
    phone: '+91 98000 11111',
    hours: '02:00 PM – 04:00 PM',
    value: 'Principal',
    option: 'Dr. V. K. Mehta (Principal & Vice Chancellor)',
  },
  {
    name: 'Dr. S. Roy',
    role: 'Dean of Academic Affairs',
    icon: '🎓',
    iconClass: 'bg-secondary text-white',
    badgeClass: 'pixel-badge pixel-badge-blue',
    office: 'Academic Block A Room 205',
    email: 'dean.academics@edupixel.edu',
    phone: '+91 98000 22222',
    hours: '11:00 AM – 01:00 PM',
    value: 'Dean',
    option: 'Dr. S. Roy (Dean of Academic Affairs)',
  },
  {
    name: 'Prof. A. N. Vance',
    role: 'Chief Registrar & Disciplinary Head',
    icon: '📜',
    iconClass: 'bg-primary text-white',
    badgeClass: 'pixel-badge',
    office: 'Admin Wing Room 108',
    email: 'registrar@edupixel.edu',
    phone: '+91 98000 33333',
    hours: '10:00 AM – 12:00 PM',
    value: 'Registrar',
    option: 'Prof. A. N. Vance (Chief Registrar)',
  },
]

const SEVERITIES = [
  { value: 'Standard', label: 'Standard Administrative Query' },
  { value: 'Urgent', label: 'Urgent Academic Discrepancy' },
  { value: 'Critical', label: 'Critical Disciplinary / Policy Concern' },
]

const EMPTY_FORM = { authority: 'Principal', severity: 'Standard', subject: '', details: '' }

export default function Escalations() {
  const showToast = useToast()
  const [form, setForm] = useState(EMPTY_FORM)

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.subject.trim() || !form.details.trim()) {
      showToast('Please fill in the subject and the description.', 'warning', 'INCOMPLETE FORM')
      return
    }
    showToast(`✓ Escalation ticket dispatched successfully to ${form.authority}! Subject: ${form.subject}`, 'success')
    setForm({ ...form, subject: '', details: '' })
  }

  return (
    <>
      <PageBanner
        badge="Executive Leadership Desk"
        badgeClass="pixel-badge pixel-badge-gold"
        title="Higher Authorities & Escalations"
        titleClass="text-secondary"
        subtitle="Direct contact directory for institution deans & raise urgent administrative concerns to higher authorities."
      >
        <Link to="/admin" className="btn-pixel btn-pixel-secondary">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Contact directory */}
        <div>
          <h2 className="text-3xl font-bold text-secondary uppercase mb-4 border-b-4 border-on-surface pb-2">
            🏛️ Higher Authorities Contact Directory
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AUTHORITIES.map((person) => (
              <div key={person.name} className="pixel-card bg-surface-container-lowest">
                <div
                  className={`w-16 h-16 ${person.iconClass} text-3xl flex items-center justify-center mb-3 pixel-border`}
                  style={person.iconStyle}
                >
                  {person.icon}
                </div>
                <h3 className="text-2xl font-bold text-on-surface">{person.name}</h3>
                <span className={`${person.badgeClass} text-xs mb-3`}>{person.role}</span>
                <div className="space-y-1 font-mono text-xs text-on-surface-variant">
                  <p>
                    <strong>Office:</strong> {person.office}
                  </p>
                  <p>
                    <strong>Email:</strong> {person.email}
                  </p>
                  <p>
                    <strong>Direct Line:</strong> {person.phone}
                  </p>
                  <p>
                    <strong>Office Hours:</strong> {person.hours}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Escalation form */}
        <div className="pixel-card bg-surface-container-low">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b-4 border-on-surface">
            <span className="text-3xl">🚨</span>
            <h3 className="text-3xl font-bold text-error uppercase" style={{ color: '#ba1a1a' }}>
              Raise Formal Concern to Higher Authority
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="escalate-authority" className="block font-bold text-on-surface text-sm uppercase mb-1">
                  Target Authority
                </label>
                <select
                  id="escalate-authority"
                  name="authority"
                  className="pixel-input mb-0"
                  value={form.authority}
                  onChange={handleChange}
                >
                  {AUTHORITIES.map((person) => (
                    <option key={person.value} value={person.value}>
                      {person.option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="escalate-severity" className="block font-bold text-on-surface text-sm uppercase mb-1">
                  Severity Level
                </label>
                <select
                  id="escalate-severity"
                  name="severity"
                  className="pixel-input mb-0"
                  value={form.severity}
                  onChange={handleChange}
                >
                  {SEVERITIES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="escalate-subject" className="block font-bold text-on-surface text-sm uppercase mb-1">
                Concern Subject Line
              </label>
              <input
                type="text"
                id="escalate-subject"
                name="subject"
                className="pixel-input mb-0"
                placeholder="e.g. Discrepancy in Semester Exam Seating / Urgent Facility Malfunction"
                value={form.subject}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="escalate-details" className="block font-bold text-on-surface text-sm uppercase mb-1">
                Detailed Description & Reference Roll Nos.
              </label>
              <textarea
                id="escalate-details"
                name="details"
                className="pixel-input mb-0 h-32"
                placeholder="State the complete details of the issue, affected student roll numbers, and requested resolution..."
                value={form.details}
                onChange={handleChange}
              ></textarea>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="btn-pixel bg-error text-white py-3 text-lg w-full md:w-auto"
                style={{ backgroundColor: '#ba1a1a' }}
              >
                🚀 Dispatch Escalation Ticket
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  )
}
