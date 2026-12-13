import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { getActivities } from '../../utils/storage'

// Older entries that were already on the page
const HISTORY = [
  { time: 'Aug 23, 2026 - 11:42 AM', user: 'Dr. Rajesh Kumar', action: 'Leave Approval', badge: 'pixel-badge', details: 'Approved 3-day Medical Leave application for Arjun Sharma (Roll 101).' },
  { time: 'Aug 23, 2026 - 10:15 AM', user: 'Dr. Rajesh Kumar', action: 'Timetable Edit', badge: 'pixel-badge pixel-badge-blue', details: 'Updated lecture hall allocation for CS Data Structures to Computer Lab 1.' },
  { time: 'Aug 22, 2026 - 04:30 PM', user: 'Dr. Rajesh Kumar', action: 'Attendance Marked', badge: 'pixel-badge pixel-badge-gold', details: 'Recorded daily class attendance roster for Class 10 - Section A (92% present).' },
  { time: 'Aug 22, 2026 - 02:10 PM', user: 'Dr. Rajesh Kumar', action: 'Escalation Ticket', badge: 'pixel-badge bg-error text-white', details: 'Dispatched escalation ticket to Dean of Academic Affairs regarding hall 302 projector.' },
  { time: 'Aug 21, 2026 - 01:45 PM', user: 'Dr. Rajesh Kumar', action: 'Document Verified', badge: 'pixel-badge', details: 'Verified Aadhar enrollment credential for Priya Singh (Roll 202).' },
]

export default function Activity() {
  // New entries saved by logActivity() (leave decisions, new requests...) come first
  const saved = getActivities().map((entry) => ({ ...entry, badge: 'pixel-badge pixel-badge-blue' }))
  const rows = [...saved, ...HISTORY]

  return (
    <>
      <PageBanner
        badge="System Security Audit"
        badgeClass="pixel-badge pixel-badge-blue"
        title="Admin Activity Edit Log"
        titleClass="text-secondary"
        subtitle="Chronological audit log tracking administrative modifications, leave approvals, and grade entries."
      >
        <Link to="/admin" className="btn-pixel btn-pixel-secondary">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-secondary uppercase">Administrative Activity Trail</h3>
            <span className="pixel-badge pixel-badge-gold">Live System Log</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '20%' }}>Timestamp</th>
                <th style={{ width: '20%' }}>Admin / Faculty</th>
                <th style={{ width: '20%' }}>Action Category</th>
                <th style={{ width: '40%' }}>Activity Description & Target</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  <td className="font-mono text-xs">{row.time}</td>
                  <td className="font-bold">{row.user}</td>
                  <td>
                    <span className={row.badge}>{row.action}</span>
                  </td>
                  <td>{row.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
