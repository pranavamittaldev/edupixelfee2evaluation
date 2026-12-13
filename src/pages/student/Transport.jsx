import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useToast } from '../../context/ToastContext'

export default function Transport() {
  const showToast = useToast()
  return (
    <>
      <PageBanner
        badge="Campus Shuttle Services"
        badgeClass="pixel-badge pixel-badge-blue"
        title="Transport & Bus Pass"
        subtitle="Bus route schedules, stop details, and digital bus pass validity."
      >
        <Link to="/student" className="btn-pixel">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Bus Pass Status Card */}
        <div className="pixel-card bg-surface-container-low flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="pixel-badge pixel-badge-blue text-xs mb-1">Bus Pass ID: BUS-402</span>
            <h2 className="text-3xl font-bold text-secondary">Route 4: City Center &rarr; EduPixel Campus</h2>
            <p className="text-on-surface-variant text-sm font-mono mt-1">
              Pickup Stop: Central Metro Gate | Morning Pickup: 07:45 AM | Evening Return: 05:15 PM
            </p>
          </div>
          <button
            onClick={() => showToast('Digital Bus Pass Renewed till Dec 2026!', 'success')}
            className="btn-pixel btn-pixel-secondary shrink-0"
          >
            Renew Bus Pass
          </button>
        </div>

        {/* Bus Routes Matrix */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Campus Bus Route Schedule</h3>
            <span className="pixel-badge">4 Active Shuttle Routes</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '20%' }}>Route No.</th>
                <th style={{ width: '40%' }}>Stops Covered</th>
                <th style={{ width: '25%' }}>Pickup & Departure</th>
                <th style={{ width: '15%' }}>Bus Vehicle No.</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">Route 1 (North)</td>
                <td>North Station &rarr; Civil Lines &rarr; Campus</td>
                <td className="font-mono text-sm">07:30 AM / 05:00 PM</td>
                <td className="font-mono">PB-01-A-1024</td>
              </tr>
              <tr>
                <td className="font-bold">Route 4 (Central)</td>
                <td>City Center &rarr; Central Metro &rarr; Campus</td>
                <td className="font-mono text-sm">07:45 AM / 05:15 PM</td>
                <td className="font-mono">PB-01-A-4021</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
