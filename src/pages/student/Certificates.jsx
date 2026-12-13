import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'

export default function Certificates() {
  return (
    <>
      <PageBanner
        badge="Guild Accolades & Trophies"
        badgeClass="pixel-badge pixel-badge-gold"
        title="Certificates & Achievements"
        subtitle="Official institution certificates, bonafide letters, and digital achievement badges."
      >
        <Link to="/student/academics" className="btn-pixel">
          &larr; Back to Academics
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Issued Certificate Records</h3>
            <span className="pixel-badge">4 Issued Documents</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '45%' }}>Certificate / Award Name</th>
                <th style={{ width: '25%' }}>Year Issued</th>
                <th style={{ width: '30%' }}>Verification Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold flex items-center gap-2">
                  <span>🎖️</span> Academic Excellence Certificate
                </td>
                <td>2026</td>
                <td>
                  <span className="pixel-badge pixel-badge-gold">Gold Tier Issued</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold flex items-center gap-2">
                  <span>⚽</span> Sports Achievement Award (Football Championship)
                </td>
                <td>2025</td>
                <td>
                  <span className="pixel-badge pixel-badge-blue">Verified Award</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold flex items-center gap-2">
                  <span>💻</span> Pixel Hackathon Winner Certificate
                </td>
                <td>2026</td>
                <td>
                  <span className="pixel-badge pixel-badge-gold">1st Rank Issued</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold flex items-center gap-2">
                  <span>📄</span> Bonafide Student Conduct Letter
                </td>
                <td>2026</td>
                <td>
                  <span className="pixel-badge">Ready to Download</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
