import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'

export default function Subjects() {
  return (
    <>
      <PageBanner
        badge="Semester 3 Enrolment"
        title="Enrolled Subjects"
        subtitle="Overview of registered subjects, assigned faculty, and course credit weightage."
      >
        <Link to="/student/academics" className="btn-pixel">
          &larr; Back to Academics
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Course Instructors & Credits</h3>
            <span className="pixel-badge pixel-badge-gold">Total: 15 Credits</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '45%' }}>Subject Name</th>
                <th style={{ width: '35%' }}>Faculty / Instructor</th>
                <th style={{ width: '20%' }}>Credit Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">Mathematics III (Discrete Mathematics)</td>
                <td>Mr. Sharma (Dept. of Mathematics)</td>
                <td>
                  <span className="pixel-badge">4 Credits</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">Physics (Quantum & Semiconductor Electronics)</td>
                <td>Mrs. Singh (Dept. of Applied Physics)</td>
                <td>
                  <span className="pixel-badge pixel-badge-blue">4 Credits</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">Computer Science & Advanced Data Structures</td>
                <td>Mr. Kumar (Dept. of CSE)</td>
                <td>
                  <span className="pixel-badge pixel-badge-gold">4 Credits</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">Technical English & Professional Communication</td>
                <td>Ms. Kaur (Dept. of Humanities)</td>
                <td>
                  <span className="pixel-badge">3 Credits</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
