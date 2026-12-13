import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { REQUEST_TYPES, STARTING_REQUESTS } from '../../data/requests'
import { logActivity } from '../../utils/storage'

const EMPTY_FORM = { category: REQUEST_TYPES[0].value, dates: '', reason: '' }

function StatusBadge({ status }) {
  if (status === 'APPROVED') return <span className="pixel-badge bg-primary text-white">✓ APPROVED & ISSUED</span>
  if (status === 'REJECTED') return <span className="pixel-badge bg-error text-white">✗ APPLICATION REJECTED</span>
  return <span className="pixel-badge pixel-badge-gold">PENDING APPROVAL</span>
}

export default function Requests() {
  const { user } = useAuth()
  const showToast = useToast()
  const [requests, setRequests] = useLocalStorage('edupixel_requests', STARTING_REQUESTS)
  const [form, setForm] = useState(EMPTY_FORM)

  // Only this student's requests (the demo student's are shown too, like the old page)
  const myRequests = requests.filter(
    (r) => !r.studentName || r.studentName === user.name || r.studentName === 'Arjun Sharma',
  )

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!form.dates.trim() || !form.reason.trim()) {
      showToast('Please fill in both dates and reason details.', 'warning', 'INCOMPLETE FORM')
      return
    }

    const newRequest = {
      id: 'REQ-' + Math.floor(1000 + Math.random() * 9000),
      studentName: user.name,
      roll: 'Roll 101 (10-A)',
      category: form.category,
      dates: form.dates.trim(),
      reason: form.reason.trim(),
      file: 'Submitted_Application.pdf',
      status: 'PENDING',
      dateSubmitted: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    }

    // Newest first
    setRequests([newRequest, ...requests])
    logActivity('Student Submitted Request', `${user.name} applied for ${newRequest.category} (${newRequest.id})`, user.name)
    setForm({ ...form, dates: '', reason: '' })
    showToast(
      `✓ Request (${newRequest.category}) submitted as [${newRequest.id}]! Live status is tracking in the log below.`,
      'success',
      'APPLICATION DISPATCHED',
    )
  }

  // Delete a request (only allowed while it is still pending)
  function withdraw(id) {
    if (!window.confirm(`Withdraw request ${id}?`)) return
    setRequests(requests.filter((r) => r.id !== id))
    logActivity('Student Withdrew Request', `${user.name} withdrew ${id}`, user.name)
    showToast(`Request ${id} has been withdrawn.`, 'info', 'REQUEST WITHDRAWN')
  }

  return (
    <>
      <PageBanner
        badge="Student Application Desk"
        title="Requests & Applications"
        subtitle="Apply for official certificates, medical leaves, document re-issuance, and profile updates."
      >
        <Link to="/student" className="btn-pixel">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* New request form */}
        <div className="pixel-card bg-surface-container-low">
          <h3 className="text-2xl font-bold text-primary uppercase mb-4 border-b-2 border-on-surface pb-2">
            📝 Submit New Portal Application / Request
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="req-type" className="block font-bold text-on-surface text-sm uppercase mb-1">
                  Application Type
                </label>
                <select id="req-type" name="category" className="pixel-input mb-0" value={form.category} onChange={handleChange}>
                  {REQUEST_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="req-dates" className="block font-bold text-on-surface text-sm uppercase mb-1">
                  Target Dates / Details
                </label>
                <input
                  type="text"
                  id="req-dates"
                  name="dates"
                  className="pixel-input mb-0"
                  placeholder="e.g. Aug 24 - Aug 26 or Certificate Purpose"
                  value={form.dates}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label htmlFor="req-reason" className="block font-bold text-on-surface text-sm uppercase mb-1">
                Reason & Application Description
              </label>
              <textarea
                id="req-reason"
                name="reason"
                className="pixel-input mb-0 h-28"
                placeholder="State full details of your application or reason for leave..."
                value={form.reason}
                onChange={handleChange}
              ></textarea>
            </div>

            <div className="pt-2">
              <button type="submit" className="btn-pixel py-3 text-lg w-full md:w-auto">
                🚀 Submit Application to Administration
              </button>
            </div>
          </form>
        </div>

        {/* Request history */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Request History Log</h3>
            <span className="pixel-badge">Live Status Tracking</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '25%' }}>Request ID & Type</th>
                <th style={{ width: '20%' }}>Date Submitted</th>
                <th style={{ width: '35%' }}>Reason / Summary</th>
                <th style={{ width: '20%' }}>Approval Status</th>
              </tr>
            </thead>
            <tbody>
              {myRequests.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-on-surface-variant font-mono">
                    No requests submitted yet. Use the form above to submit an application.
                  </td>
                </tr>
              ) : (
                myRequests.map((r) => (
                  <tr key={r.id}>
                    <td className="font-bold">
                      <div className="text-primary">{r.id}</div>
                      <span className="pixel-badge text-xs">{r.category}</span>
                    </td>
                    <td className="font-mono text-sm">{r.dateSubmitted}</td>
                    <td className="text-sm">
                      <div className="font-bold">{r.reason}</div>
                      {r.dates && r.dates !== 'N/A' && (
                        <div className="text-xs text-on-surface-variant font-mono mt-1">Dates: {r.dates}</div>
                      )}
                      {r.adminNotes && (
                        <div className="text-xs text-secondary font-mono mt-1">Faculty Remarks: {r.adminNotes}</div>
                      )}
                    </td>
                    <td>
                      <StatusBadge status={r.status} />
                      {r.status === 'PENDING' && (
                        <button
                          type="button"
                          onClick={() => withdraw(r.id)}
                          className="btn-pixel btn-pixel-secondary text-xs py-1 px-3 mt-2 block"
                        >
                          Withdraw
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
