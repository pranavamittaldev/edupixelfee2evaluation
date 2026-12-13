import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import FetchStatus from '../../components/FetchStatus'
import { useFetch } from '../../hooks/useFetch'
import { API_URL, updateRequest } from '../../api/api'
import { logActivity } from '../../utils/storage'

// Colour of the category badge
function categoryClass(category) {
  if (category.includes('Medical')) return 'pixel-badge bg-error text-white'
  if (category.includes('Hackathon') || category.includes('Duty')) return 'pixel-badge pixel-badge-gold'
  return 'pixel-badge'
}

export default function Leaves() {
  const { user } = useAuth()
  const showToast = useToast()
  // GET /requests: the same list the student Requests page uses, so decisions show up there too
  const { data, setData, loading, error, retry } = useFetch(`${API_URL}/requests`)
  const requests = data || []

  const pendingCount = requests.filter((r) => r.status === 'PENDING').length

  async function decide(id, decision) {
    const notes = decision === 'APPROVED' ? `Approved by ${user.name}` : 'Rejected due to academic schedule'

    try {
      // PATCH /requests/:id changes only these two fields on the server
      const saved = await updateRequest(id, { status: decision, adminNotes: notes })
      // Make a new array where only the chosen request is replaced
      setData(requests.map((r) => (r.id === id ? saved : r)))
    } catch (err) {
      showToast(`Could not save the decision. ${err.message}`, 'error', 'SERVER ERROR')
      return
    }

    const request = requests.find((r) => r.id === id)
    logActivity(
      `Faculty ${decision} Leave`,
      `Application ${id} for ${request.studentName} was ${decision.toLowerCase()}`,
      user.name,
    )

    if (decision === 'APPROVED') {
      showToast(`✓ Request [${id}] has been APPROVED. Student portal updated.`, 'success', 'FACULTY APPROVAL')
    } else {
      showToast(`✗ Request [${id}] has been REJECTED. Record logged.`, 'error', 'FACULTY DECISION')
    }
  }

  return (
    <>
      <PageBanner
        badge="Faculty Authorization Desk"
        badgeClass="pixel-badge pixel-badge-blue"
        title="Approve Medical & Duty Leaves"
        titleClass="text-secondary"
        subtitle="Inspect student medical notes, inter-college duty leave applications, and issue official attendance exemptions."
      >
        <Link to="/admin" className="btn-pixel btn-pixel-secondary">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-6">
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-secondary uppercase">Pending Leave Applications</h3>
            <span className="pixel-badge pixel-badge-gold">{pendingCount} Applications Pending</span>
          </div>

          <FetchStatus loading={loading} error={error} onRetry={retry} loadingText="Loading leave applications..." />

          {!loading && !error && (
            <table className="pixel-table">
              <thead>
                <tr>
                  <th style={{ width: '20%' }}>Student & Roll</th>
                  <th style={{ width: '15%' }}>Leave Category</th>
                  <th style={{ width: '20%' }}>Leave Dates</th>
                  <th style={{ width: '25%' }}>Reason & Proof</th>
                  <th style={{ width: '20%' }}>Faculty Decision</th>
                </tr>
              </thead>
              <tbody>
                {requests.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center py-6 text-on-surface-variant font-mono">
                      No leave applications currently on record.
                    </td>
                  </tr>
                )}
                {requests.map((req) => (
                  <tr key={req.id}>
                    <td className="font-bold">
                      <div>{req.studentName}</div>
                      <span className="pixel-badge text-xs">{req.roll || 'Roll 101 (10-A)'}</span>
                      <div className="text-xs font-mono text-primary mt-1">{req.id}</div>
                    </td>
                    <td>
                      <span className={categoryClass(req.category)}>{req.category}</span>
                    </td>
                    <td className="font-mono text-sm">{req.dates || req.dateSubmitted}</td>
                    <td className="text-sm">
                      <div className="font-bold">{req.reason}</div>
                      <span className="text-xs text-primary font-bold">📄 {req.file || 'Document_Attached.pdf'}</span>
                    </td>
                    <td>
                      {req.status === 'PENDING' && (
                        <div className="flex gap-2">
                          <button onClick={() => decide(req.id, 'APPROVED')} className="btn-pixel text-xs py-1 px-3">
                            Approve
                          </button>
                          <button
                            onClick={() => decide(req.id, 'REJECTED')}
                            className="btn-pixel btn-pixel-secondary text-xs py-1 px-3 bg-error text-white"
                            style={{ backgroundColor: '#ba1a1a' }}
                          >
                            Reject
                          </button>
                        </div>
                      )}
                      {req.status === 'APPROVED' && (
                        <span className="pixel-badge bg-primary text-white text-xs">
                          ✓ Approved & Exemption Granted
                        </span>
                      )}
                      {req.status === 'REJECTED' && (
                        <span className="pixel-badge bg-error text-white text-xs">✗ Leave Rejected</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </>
  )
}
