import { useState } from 'react'
import { Link } from 'react-router-dom'
import Modal from '../../components/Modal'
import PageBanner from '../../components/PageBanner'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import FetchStatus from '../../components/FetchStatus'
import { useFetch } from '../../hooks/useFetch'
import { API_URL, addTicket } from '../../api/api'
import { MESS_MENU, TICKET_CATEGORIES, TICKET_PRIORITIES } from '../../data/hostel'
import { logActivity } from '../../utils/storage'

const ROOM = 'Block B — Room 304'
const EMPTY_TICKET = { category: TICKET_CATEGORIES[0].value, priority: TICKET_PRIORITIES[0].value, issue: '' }

function TicketStatus({ status }) {
  if (status === 'RESOLVED') return <span className="pixel-badge bg-primary text-white">✓ RESOLVED</span>
  if (status === 'IN_PROGRESS') return <span className="pixel-badge pixel-badge-blue">⚡ IN PROGRESS</span>
  return <span className="pixel-badge pixel-badge-gold">PENDING</span>
}

export default function Hostel() {
  const { user } = useAuth()
  const showToast = useToast()
  // GET /tickets from json-server (newest first)
  const { data, setData, loading, error, retry } = useFetch(`${API_URL}/tickets`)
  const tickets = data ? [...data].reverse() : []
  const [saving, setSaving] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [ticket, setTicket] = useState(EMPTY_TICKET)

  // Today's row in the mess menu gets highlighted
  const today = new Date().getDay()

  function handleChange(event) {
    const { name, value } = event.target
    setTicket({ ...ticket, [name]: value })
  }

  async function submitTicket() {
    if (!ticket.issue.trim()) {
      showToast('Please provide a brief description of the issue.', 'warning', 'FIELD REQUIRED')
      return
    }

    const newTicket = {
      id: 'HST-' + Math.floor(1000 + Math.random() * 9000),
      room: ROOM,
      studentName: user.name,
      category: ticket.category,
      issue: ticket.issue.trim(),
      priority: ticket.priority,
      status: 'PENDING',
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    }

    setSaving(true)
    try {
      const saved = await addTicket(newTicket) // POST /tickets
      setData([...data, saved])
      logActivity('Hostel Maintenance Logged', `${user.name} (${ROOM}) logged ${saved.category} complaint`, user.name)
      setShowModal(false)
      setTicket(EMPTY_TICKET)
      showToast(
        `✓ Ticket ${saved.id} logged successfully! Warden dispatched notification.`,
        'success',
        'MAINTENANCE LOGGED',
      )
    } catch (err) {
      showToast(`Could not save the ticket. ${err.message}`, 'error', 'SERVER ERROR')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <PageBanner
        badge="Residential Guild"
        badgeClass="pixel-badge pixel-badge-gold"
        title="Hostel & Mess Management"
        subtitle="Room allotment, weekly mess menu, dietary preferences, and hostel complaints."
      >
        <Link to="/student" className="btn-pixel">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Room allotment */}
        <div className="pixel-card bg-surface-container-low flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="pixel-badge pixel-badge-gold text-xs mb-1">Allocated Residence</span>
            <h2 className="text-3xl font-bold text-on-bg">Hostel {ROOM}</h2>
            <p className="text-on-surface-variant text-sm font-mono mt-1">
              Hostel Warden: Mr. R. P. Singh (+91 98111 22334) | Room Type: Double Seater AC
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="btn-pixel btn-pixel-secondary text-sm py-2 px-4 flex items-center gap-2"
          >
            <span>🔧</span> Log Room Maintenance Request
          </button>
        </div>

        {/* Tickets */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 pb-3 border-b-4 border-on-surface">
            <div>
              <h3 className="text-3xl font-bold text-primary uppercase">My Maintenance Tickets</h3>
              <p className="text-on-surface-variant text-xs font-mono">
                Live tracking synced across Student & Warden portals via the REST API
              </p>
            </div>
            <span className="pixel-badge pixel-badge-gold">{tickets.length} Registered Tickets</span>
          </div>

          <FetchStatus loading={loading} error={error} onRetry={retry} loadingText="Loading maintenance tickets..." />

          {!loading && !error && (
            <div className="overflow-x-auto">
              <table className="pixel-table">
                <thead>
                  <tr>
                    <th style={{ width: '20%' }}>Ticket ID & Category</th>
                    <th style={{ width: '40%' }}>Issue Description</th>
                    <th style={{ width: '20%' }}>Logged Date</th>
                    <th style={{ width: '20%' }}>Current Status</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.length === 0 && (
                    <tr>
                      <td colSpan="4" className="text-center py-6 text-on-surface-variant font-mono">
                        No maintenance tickets logged yet. Everything is in order!
                      </td>
                    </tr>
                  )}
                  {tickets.map((t) => (
                    <tr key={t.id}>
                      <td className="font-bold">
                        <div className="text-primary">{t.id}</div>
                        <span className="pixel-badge text-xs">{t.category}</span>
                      </td>
                      <td className="text-sm">
                        <div className="font-bold">{t.issue}</div>
                        <div className="text-xs text-on-surface-variant font-mono mt-1">
                          Priority: {t.priority || 'Normal'} | {t.room}
                        </div>
                      </td>
                      <td className="font-mono text-sm">{t.date}</td>
                      <td>
                        <TicketStatus status={t.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Mess menu */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 pb-3 border-b-4 border-on-surface">
            <div>
              <h3 className="text-3xl font-bold text-primary uppercase">Weekly Mess Menu Schedule</h3>
              <p className="text-on-surface-variant text-xs font-mono">Current Mess: Block B Central Dining Hall</p>
            </div>
            <div className="flex gap-2">
              <span className="pixel-badge pixel-badge-blue">Today&apos;s Menu Highlighted</span>
              <span className="pixel-badge">100% Hygienic Food</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="pixel-table">
              <thead>
                <tr>
                  <th style={{ width: '15%' }}>Day</th>
                  <th style={{ width: '25%' }}>Breakfast (07:30 - 09:30 AM)</th>
                  <th style={{ width: '30%' }}>Lunch (12:30 - 02:30 PM)</th>
                  <th style={{ width: '30%' }}>Dinner (07:30 - 09:30 PM)</th>
                </tr>
              </thead>
              <tbody>
                {MESS_MENU.map((row) => {
                  const isToday = row.day === today
                  return (
                    <tr
                      key={row.day}
                      style={
                        isToday
                          ? { outline: '4px solid #366a19', boxShadow: 'inset 0 0 12px rgba(54, 106, 25, 0.2)' }
                          : undefined
                      }
                    >
                      <td className="font-bold bg-surface-container-highest">
                        {isToday && '⭐ '}
                        {row.name}
                        {isToday && <span className="pixel-badge text-xs bg-primary text-white ml-1">TODAY</span>}
                      </td>
                      <td>{row.breakfast}</td>
                      <td>{row.lunch}</td>
                      <td>{row.dinner}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {showModal && (
        <Modal
          title="🔧 Log Maintenance Ticket"
          onClose={() => setShowModal(false)}
          footer={
            <>
              <button
                type="button"
                className="btn-pixel btn-pixel-secondary text-sm py-2 px-4"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button type="button" disabled={saving} className="btn-pixel text-sm py-2 px-4" onClick={submitTicket}>
                {saving ? 'Saving...' : 'Submit Ticket'}
              </button>
            </>
          }
        >
          <div className="space-y-4 text-left">
            <div>
              <label htmlFor="ticket-room" className="block font-bold text-xs uppercase mb-1">
                Residence Room
              </label>
              <input id="ticket-room" type="text" className="pixel-input mb-0" value={`Hostel ${ROOM}`} readOnly />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ticket-category" className="block font-bold text-xs uppercase mb-1">
                  Issue Category
                </label>
                <select
                  id="ticket-category"
                  name="category"
                  className="pixel-input mb-0"
                  value={ticket.category}
                  onChange={handleChange}
                >
                  {TICKET_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="ticket-priority" className="block font-bold text-xs uppercase mb-1">
                  Urgency Level
                </label>
                <select
                  id="ticket-priority"
                  name="priority"
                  className="pixel-input mb-0"
                  value={ticket.priority}
                  onChange={handleChange}
                >
                  {TICKET_PRIORITIES.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="ticket-issue" className="block font-bold text-xs uppercase mb-1">
                Describe the Problem in Detail
              </label>
              <textarea
                id="ticket-issue"
                name="issue"
                className="pixel-input mb-0"
                rows="3"
                placeholder="e.g. Geyser tripping switchboard when turned on..."
                value={ticket.issue}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}
