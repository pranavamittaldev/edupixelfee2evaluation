import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'

export default function Grades() {
  return (
    <>
      <PageBanner
        badge="Cumulative CGPA: 8.5 / 10.0"
        badgeClass="pixel-badge pixel-badge-gold"
        title="Grades Report"
        subtitle="Semester grade point averages and subject performance breakdown."
      >
        <Link to="/student/academics" className="btn-pixel">
          &larr; Back to Academics
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Subject Grade Breakdown</h3>
            <span className="pixel-badge">Semester 3</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '50%' }}>Subject Name</th>
                <th style={{ width: '25%' }}>Grade Awarded</th>
                <th style={{ width: '25%' }}>Grade Points</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">Mathematics III (Discrete Structures)</td>
                <td>
                  <span className="pixel-badge">A</span>
                </td>
                <td>9.0 / 10.0</td>
              </tr>
              <tr>
                <td className="font-bold">Physics (Quantum & Semiconductor Electronics)</td>
                <td>
                  <span className="pixel-badge pixel-badge-blue">B+</span>
                </td>
                <td>8.0 / 10.0</td>
              </tr>
              <tr>
                <td className="font-bold">Technical English & Professional Communication</td>
                <td>
                  <span className="pixel-badge">A</span>
                </td>
                <td>8.5 / 10.0</td>
              </tr>
              <tr>
                <td className="font-bold">Computer Science & Data Structures</td>
                <td>
                  <span className="pixel-badge pixel-badge-gold">A+</span>
                </td>
                <td>10.0 / 10.0</td>
              </tr>
            </tbody>
          </table>

          <div className="mt-6 p-4 bg-surface-container-low border-2 border-on-surface flex justify-between items-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <span className="font-bold text-lg text-primary">Cumulative Status: First Class with Distinction</span>
            <span className="pixel-badge pixel-badge-gold text-base">Overall CGPA: 8.5 / 10.0</span>
          </div>
        </div>
      </main>
    </>
  )
}
