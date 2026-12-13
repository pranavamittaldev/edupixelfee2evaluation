import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useToast } from '../../context/ToastContext'

export default function Library() {
  const showToast = useToast()
  return (
    <>
      <PageBanner
        badge="Knowledge Archive"
        badgeClass="pixel-badge pixel-badge-gold"
        title="Academy Library Portal"
        subtitle="Search catalog books, view currently issued titles, return due dates, and fine details."
      >
        <Link to="/student" className="btn-pixel">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Book Search Card */}
        <div className="pixel-card bg-surface-container-low">
          <h3 className="text-2xl font-bold text-primary uppercase mb-2 border-b-2 border-on-surface pb-2">
            📖 Search Academy Catalog & E-Books
          </h3>
          <div className="flex gap-4">
            <input
              type="text"
              className="pixel-input mb-0"
              placeholder="Search by Book Title, Author, or ISBN (e.g. Introduction to Algorithms, Cormen)..."
            />
            <button onClick={() => showToast('Searching catalog... 3 matches found.', 'success')} className="btn-pixel shrink-0">
              Search Catalog
            </button>
          </div>
        </div>

        {/* Currently Issued Books Table */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Currently Issued Books</h3>
            <span className="pixel-badge">2 Books Issued</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '40%' }}>Book Title & Author</th>
                <th style={{ width: '20%' }}>Issue Date</th>
                <th style={{ width: '20%' }}>Return Due Date</th>
                <th style={{ width: '20%' }}>Fine Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">Introduction to Algorithms (4th Ed.) — T. Cormen</td>
                <td className="font-mono text-sm">10 August 2026</td>
                <td className="font-mono text-sm font-bold text-primary">28 August 2026</td>
                <td>
                  <span className="pixel-badge">NO FINE (Active)</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">Discrete Mathematics & Applications — K. Rosen</td>
                <td className="font-mono text-sm">05 August 2026</td>
                <td className="font-mono text-sm font-bold text-primary">25 August 2026</td>
                <td>
                  <span className="pixel-badge">NO FINE (Active)</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
