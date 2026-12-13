import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useToast } from '../../context/ToastContext'

export default function Documents() {
  const showToast = useToast()
  const [category, setCategory] = useState('Migration Certificate')
  const [fileName, setFileName] = useState('')

  function uploadDocument(event) {
    event.preventDefault()
    if (!fileName) {
      showToast('Please choose a file to upload first.', 'warning', 'NO FILE')
      return
    }
    showToast(`✓ Document (${category}) uploaded successfully! Submitted for Faculty Verification.`, 'success')
  }
  return (
    <>
      <PageBanner
        badge="Enrolment Vault"
        badgeClass="pixel-badge pixel-badge-blue"
        title="Documents & Uploads Vault"
        subtitle="My uploaded credentials, official certificates, and document verification status."
      >
        <Link to="/student" className="btn-pixel">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Upload Document Form Card */}
        <div className="pixel-card bg-surface-container-low">
          <h3 className="text-2xl font-bold text-primary uppercase mb-3 border-b-2 border-on-surface pb-2">
            📤 Upload New Document for Verification
          </h3>
          <form
            onSubmit={uploadDocument}
            noValidate
            className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end"
          >
            <div>
              <label htmlFor="doc-category" className="block font-bold text-xs uppercase mb-1">
                Document Category
              </label>
              <select id="doc-category" className="pixel-input mb-0" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="Migration Certificate">Migration Certificate</option>
                <option value="Aadhar Card Copy">Aadhar Card Verification</option>
                <option value="Transfer Certificate">Transfer Certificate (TC)</option>
                <option value="Medical Certificate">Medical Fitness Certificate</option>
              </select>
            </div>
            <div>
              <label htmlFor="doc-file" className="block font-bold text-xs uppercase mb-1">
                Select File (PDF / PNG / JPG)
              </label>
              <input
                type="file"
                id="doc-file"
                className="pixel-input mb-0 py-2 bg-white"
                onChange={(e) => setFileName(e.target.files[0]?.name || '')}
              />
            </div>
            <div>
              <button type="submit" className="btn-pixel w-full py-3">
                Submit Document Upload
              </button>
            </div>
          </form>
        </div>

        {/* Verified Documents Table */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">My Uploaded Documents</h3>
            <span className="pixel-badge">4 Verified Files</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '40%' }}>Document Name</th>
                <th style={{ width: '25%' }}>Upload Date</th>
                <th style={{ width: '20%' }}>Verification Status</th>
                <th style={{ width: '15%' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold flex items-center gap-2">📄 10th Class Board Marksheet</td>
                <td className="font-mono text-sm">01 August 2024</td>
                <td>
                  <span className="pixel-badge">VERIFIED</span>
                </td>
                <td>
                  <button
                    onClick={() => showToast('Viewing 10th_Marksheet.pdf', 'success')}
                    className="btn-pixel text-xs py-1 px-3"
                  >
                    View
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-bold flex items-center gap-2">📄 12th Class Senior Secondary Marksheet</td>
                <td className="font-mono text-sm">01 August 2024</td>
                <td>
                  <span className="pixel-badge">VERIFIED</span>
                </td>
                <td>
                  <button
                    onClick={() => showToast('Viewing 12th_Marksheet.pdf', 'success')}
                    className="btn-pixel text-xs py-1 px-3"
                  >
                    View
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-bold flex items-center gap-2">📄 Aadhar Card National ID</td>
                <td className="font-mono text-sm">05 August 2024</td>
                <td>
                  <span className="pixel-badge">VERIFIED</span>
                </td>
                <td>
                  <button
                    onClick={() => showToast('Viewing Aadhar_Card.pdf', 'success')}
                    className="btn-pixel text-xs py-1 px-3"
                  >
                    View
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-bold flex items-center gap-2">📄 Migration Certificate</td>
                <td className="font-mono text-sm">22 August 2026</td>
                <td>
                  <span className="pixel-badge pixel-badge-gold">UNDER REVIEW</span>
                </td>
                <td>
                  <button
                    onClick={() => showToast('Viewing Migration_Cert_Draft.pdf', 'success')}
                    className="btn-pixel btn-pixel-secondary text-xs py-1 px-3"
                  >
                    View Draft
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
