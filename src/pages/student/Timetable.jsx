import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'

export default function Timetable() {
  return (
    <>
      <PageBanner
        badge="Weekly Quest Schedule"
        title="Class Timetable"
        subtitle="Class timings, daily lecture slots, and classroom locations."
      >
        <Link to="/student/academics" className="btn-pixel">
          &larr; Back to Academics
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Weekly Lecture Schedule</h3>
            <span className="pixel-badge pixel-badge-blue">Section 3-A</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '20%' }}>Time Slot</th>
                <th style={{ width: '26%' }}>Monday</th>
                <th style={{ width: '27%' }}>Tuesday</th>
                <th style={{ width: '27%' }}>Wednesday</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold bg-surface-container-highest">09:00 AM - 10:00 AM</td>
                <td>
                  <div className="font-bold text-primary">Mathematics III</div>
                  <div className="text-xs text-on-surface-variant">Hall 302 (Prof. Raman)</div>
                </td>
                <td>
                  <div className="font-bold text-secondary">Physics Lab</div>
                  <div className="text-xs text-on-surface-variant">Lab 2 (Dr. Verma)</div>
                </td>
                <td>
                  <div className="font-bold text-primary">Computer Science</div>
                  <div className="text-xs text-on-surface-variant">Hall 302 (Prof. Gupta)</div>
                </td>
              </tr>
              <tr>
                <td className="font-bold bg-surface-container-highest">10:00 AM - 11:00 AM</td>
                <td>
                  <div className="font-bold text-tertiary">Technical English</div>
                  <div className="text-xs text-on-surface-variant">Hall 305 (Dr. Sarah)</div>
                </td>
                <td>
                  <div className="font-bold text-primary">Mathematics III</div>
                  <div className="text-xs text-on-surface-variant">Hall 302 (Prof. Raman)</div>
                </td>
                <td>
                  <div className="font-bold text-secondary">Physics Lecture</div>
                  <div className="text-xs text-on-surface-variant">Hall 101 (Dr. Verma)</div>
                </td>
              </tr>
              <tr>
                <td className="font-bold bg-surface-container-highest">11:00 AM - 12:00 PM</td>
                <td>
                  <div className="font-bold text-primary">CS Data Lab</div>
                  <div className="text-xs text-on-surface-variant">Computer Lab 1</div>
                </td>
                <td>
                  <div className="font-bold text-tertiary">Technical English</div>
                  <div className="text-xs text-on-surface-variant">Hall 305 (Dr. Sarah)</div>
                </td>
                <td>
                  <div className="font-bold text-primary">Mathematics Tutorial</div>
                  <div className="text-xs text-on-surface-variant">Hall 302 (Prof. Raman)</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
