import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useToast } from '../../context/ToastContext'

export default function Campus() {
  const showToast = useToast()
  return (
    <>
      <PageBanner
        badge="Guild Societies & Culture"
        badgeClass="pixel-badge pixel-badge-blue"
        title="Campus Life & Clubs"
        subtitle="Join student clubs, participate in workshops, cultural fests, and college activities."
      >
        <Link to="/student" className="btn-pixel">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Clubs & Societies Grid */}
        <div>
          <h2 className="text-3xl font-bold text-primary uppercase mb-4 border-b-4 border-on-surface pb-2">
            ⚔️ Active Student Clubs & Societies
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Club 1 */}
            <div className="pixel-card bg-surface-container-low">
              <div className="w-14 h-14 bg-secondary text-white text-3xl flex items-center justify-center mb-3 pixel-border">
                💻
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-1">Pixel Code Guild</h3>
              <p className="text-xs text-on-surface-variant mb-3">
                Competitive programming, web design, & monthly hackathons.
              </p>
              <button
                onClick={() => showToast('Enrolled in Pixel Code Guild!', 'success')}
                className="btn-pixel btn-pixel-secondary w-full text-xs"
              >
                Join Guild
              </button>
            </div>

            {/* Club 2 */}
            <div className="pixel-card bg-surface-container-low">
              <div
                className="w-14 h-14 bg-gold-accent text-on-bg text-3xl flex items-center justify-center mb-3 pixel-border"
                style={{ backgroundColor: '#d4a73e' }}
              >
                ⚽
              </div>
              <h3 className="text-2xl font-bold text-on-bg mb-1">Sports & Athletics Club</h3>
              <p className="text-xs text-on-surface-variant mb-3">
                Football, Cricket tournaments, & inter-college meets.
              </p>
              <button onClick={() => showToast('Enrolled in Sports Club!', 'success')} className="btn-pixel w-full text-xs">
                Join Club
              </button>
            </div>

            {/* Club 3 */}
            <div className="pixel-card bg-surface-container-low">
              <div className="w-14 h-14 bg-primary text-white text-3xl flex items-center justify-center mb-3 pixel-border">
                🎭
              </div>
              <h3 className="text-2xl font-bold text-primary mb-1">Cultural & Drama Society</h3>
              <p className="text-xs text-on-surface-variant mb-3">
                Annual fest performance, music, & theatrical plays.
              </p>
              <button onClick={() => showToast('Enrolled in Cultural Society!', 'success')} className="btn-pixel w-full text-xs">
                Join Society
              </button>
            </div>
          </div>
        </div>

        {/* Upcoming Workshops & Events */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Upcoming Campus Workshops</h3>
            <span className="pixel-badge">Academic Session 2026</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '40%' }}>Event / Workshop Name</th>
                <th style={{ width: '25%' }}>Date & Time</th>
                <th style={{ width: '20%' }}>Venue</th>
                <th style={{ width: '15%' }}>Registration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">AI & Machine Learning Bootcamp</td>
                <td className="font-mono text-sm">Sep 02, 2026 (10:00 AM)</td>
                <td>Main Auditorium</td>
                <td>
                  <span className="pixel-badge">OPEN</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">Web3 & Retro Game Dev Workshop</td>
                <td className="font-mono text-sm">Sep 15, 2026 (02:00 PM)</td>
                <td>Computer Lab 1</td>
                <td>
                  <span className="pixel-badge pixel-badge-gold">FREE PASS</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
