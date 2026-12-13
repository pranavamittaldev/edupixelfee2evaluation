import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useToast } from '../../context/ToastContext'

const STARTING_DOCS = [
  { roll: '201', name: 'Rahul Sharma', group: 'Class 10-B', document: 'Original Migration Certificate', verified: false },
  { roll: '010', name: 'Chirag Mehta', group: 'Class 10-A', document: 'Aadhar Card Verification Copy', verified: false },
  { roll: '020', name: 'Lokesh Choudhary', group: 'Class 10-A', document: 'Transfer Certificate (TC)', verified: false },
]

export default function AdminDocuments() {
  const showToast = useToast()
  const [docs, setDocs] = useState(STARTING_DOCS)
  const actionCount = docs.filter((doc) => !doc.verified).length

  function sendReminder(name) {
    showToast(`📧 Automated document reminder notification sent to ${name}!`, 'success')
  }

  function markVerified(roll) {
    setDocs(docs.map((doc) => (doc.roll === roll ? { ...doc, verified: true } : doc)))
  }

  return (
    <>
      <PageBanner
        badge="Enrolment Compliance"
        badgeClass="pixel-badge pixel-badge-blue"
        title="Pending Student Documents"
        titleClass="text-secondary"
        subtitle="Track missing student enrollment certificates, send reminders, and verify submitted credentials."
      >
        <Link to="/admin" className="btn-pixel btn-pixel-secondary">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-secondary uppercase">Pending Enrolment Credentials Matrix</h3>
            <span className="pixel-badge bg-error text-white">{actionCount} Action Required</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '25%' }}>Student & Roll No.</th>
                <th style={{ width: '15%' }}>Group / Class</th>
                <th style={{ width: '35%' }}>Missing / Pending Document</th>
                <th style={{ width: '25%' }}>Admin Action</th>
              </tr>
            </thead>
            <tbody>
              {docs.map((doc) => (
                <tr key={doc.roll}>
                  <td className="font-bold">
                    <div>{doc.name}</div>
                    <span className="pixel-badge text-xs">Roll {doc.roll}</span>
                  </td>
                  <td>{doc.group}</td>
                  <td>
                    <span className="pixel-badge bg-error text-white text-xs mb-1">Missing</span>
                    <div className="font-bold text-sm">{doc.document}</div>
                  </td>
                  <td>
                    {doc.verified ? (
                      <span className="pixel-badge bg-primary text-white text-xs">✓ Verified & Cleared</span>
                    ) : (
                      <div className="flex gap-2">
                        <button onClick={() => sendReminder(doc.name)} className="btn-pixel text-xs py-1 px-3">
                          Send Reminder
                        </button>
                        <button
                          onClick={() => markVerified(doc.roll)}
                          className="btn-pixel btn-pixel-secondary text-xs py-1 px-3"
                        >
                          Mark Verified
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
