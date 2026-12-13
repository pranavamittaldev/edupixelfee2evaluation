import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useToast } from '../../context/ToastContext'

const EMPTY_TICKET = { category: 'IT Portal Issue', subject: '', message: '' }

export default function Support() {
  const showToast = useToast()
  const [ticket, setTicket] = useState(EMPTY_TICKET)

  function handleChange(event) {
    const { name, value } = event.target
    setTicket({ ...ticket, [name]: value })
  }

  function submitSupportTicket(event) {
    event.preventDefault()
    if (!ticket.subject.trim() || !ticket.message.trim()) {
      showToast('Please fill in the subject and the message.', 'warning', 'INCOMPLETE FORM')
      return
    }
    const ticketId = 'TKT-' + Math.floor(1000 + Math.random() * 9000)
    showToast(`✓ Support Ticket ${ticketId} generated! Administration will respond within 24 hours.`, 'success')
    setTicket(EMPTY_TICKET)
  }

  return (
    <>
      <PageBanner
        badge="Student Assistance Desk"
        badgeClass="pixel-badge bg-error text-white"
        title="Help & Support Center"
        subtitle="Raise complaints, track support tickets, read FAQs, and contact academy administration."
      >
        <Link to="/student" className="btn-pixel">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Raise Complaint / Support Ticket Form */}
        <div className="pixel-card bg-surface-container-low">
          <h3 className="text-2xl font-bold text-primary uppercase mb-4 border-b-2 border-on-surface pb-2">
            💬 Raise Support Ticket / Complaint
          </h3>
          <form onSubmit={submitSupportTicket} noValidate className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ticket-cat" className="block font-bold text-xs uppercase mb-1">
                  Category
                </label>
                <select id="ticket-cat" name="category" className="pixel-input mb-0" value={ticket.category} onChange={handleChange}>
                  <option value="IT Portal Issue">IT Portal Issue / Login Error</option>
                  <option value="Academic Query">Academic / Exam Query</option>
                  <option value="Fee Payment Discrepancy">Fee Payment Discrepancy</option>
                  <option value="Hostel Complaint">Hostel / Amenity Complaint</option>
                </select>
              </div>
              <div>
                <label htmlFor="ticket-sub" className="block font-bold text-xs uppercase mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="ticket-sub"
                  name="subject"
                  className="pixel-input mb-0"
                  placeholder="Brief subject line..."
                  value={ticket.subject}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div>
              <label htmlFor="ticket-msg" className="block font-bold text-xs uppercase mb-1">
                Detailed Message
              </label>
              <textarea
                id="ticket-msg"
                name="message"
                className="pixel-input mb-0 h-28"
                placeholder="Describe your issue in detail..."
                value={ticket.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <button type="submit" className="btn-pixel py-3 text-lg w-full md:w-auto">
              🚀 Submit Support Ticket
            </button>
          </form>
        </div>

        {/* Frequently Asked Questions (FAQs) */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Frequently Asked Questions</h3>
            <span className="pixel-badge">Self Help</span>
          </div>

          <div className="space-y-4 font-mono text-sm">
            <div className="p-3 bg-surface border-2 border-on-surface">
              <p className="font-bold text-primary">Q: How do I apply for Medical Attendance Exemption?</p>
              <p className="text-on-surface-variant text-xs mt-1">
                A: Navigate to "Requests & Applications" or "Leaves" module, upload doctor notes in PDF, and submit for
                Faculty Approval.
              </p>
            </div>

            <div className="p-3 bg-surface border-2 border-on-surface">
              <p className="font-bold text-primary">Q: Where can I download official semester fee receipts?</p>
              <p className="text-on-surface-variant text-xs mt-1">
                A: Go to "Fees & Payments" module under Treasury and click "Download Receipt" next to your confirmed
                transaction ID.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
