import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useToast } from '../../context/ToastContext'

export default function Career() {
  const showToast = useToast()
  return (
    <>
      <PageBanner
        badge="Career & Guild Placements"
        badgeClass="pixel-badge pixel-badge-gold"
        title="Placements, Internships & Jobs"
        subtitle="Explore campus placement drives, summer internships, resume building, and career resources."
      >
        <Link to="/student" className="btn-pixel">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Placement Opportunities Grid */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Active Internship & Job Openings</h3>
            <span className="pixel-badge pixel-badge-gold">Verified Recruiters</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '35%' }}>Company & Role</th>
                <th style={{ width: '20%' }}>Package / Stipend</th>
                <th style={{ width: '25%' }}>Eligible Batch & Criteria</th>
                <th style={{ width: '20%' }}>Application Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">
                  <div>Google Software Engineering Intern</div>
                  <span className="pixel-badge pixel-badge-blue text-xs">Summer Internship 2027</span>
                </td>
                <td className="font-mono font-bold text-primary">₹ 1,25,000 / Month</td>
                <td className="text-sm">B.Tech CSE (CGPA &gt;= 8.0)</td>
                <td>
                  <button
                    onClick={() => showToast('Application submitted for Google Internship!', 'success')}
                    className="btn-pixel text-xs py-1 px-3"
                  >
                    Apply Now
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-bold">
                  <div>Microsoft Full Stack Developer</div>
                  <span className="pixel-badge pixel-badge-gold text-xs">Full-Time Placement</span>
                </td>
                <td className="font-mono font-bold text-primary">₹ 28,00,000 / Year</td>
                <td className="text-sm">B.Tech CSE (Final Year)</td>
                <td>
                  <button
                    onClick={() => showToast('Application submitted for Microsoft Drive!', 'success')}
                    className="btn-pixel text-xs py-1 px-3"
                  >
                    Apply Now
                  </button>
                </td>
              </tr>
              <tr>
                <td className="font-bold">
                  <div>Amazon SDE Summer Intern</div>
                  <span className="pixel-badge text-xs">Internship Drive</span>
                </td>
                <td className="font-mono font-bold text-primary">₹ 1,10,000 / Month</td>
                <td className="text-sm">B.Tech CSE / MCA</td>
                <td>
                  <button
                    onClick={() => showToast('Application submitted for Amazon SDE Intern!', 'success')}
                    className="btn-pixel text-xs py-1 px-3"
                  >
                    Apply Now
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
