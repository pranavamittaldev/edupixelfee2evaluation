import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'

export default function Calendar() {
  return (
    <>
      <PageBanner
        badge="Quest Timeline"
        badgeClass="pixel-badge pixel-badge-gold"
        title="Academic Calendar"
        subtitle="Official schedule of semester milestones, exams, holidays, and quest deadlines."
      >
        <Link to="/student/academics" className="btn-pixel">
          &larr; Back to Academics
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Important Academic Milestones</h3>
            <span className="pixel-badge">Academic Session 2026</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '50%' }}>Academic Event / Milestone</th>
                <th style={{ width: '30%' }}>Scheduled Date</th>
                <th style={{ width: '20%' }}>Category</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">Semester Commencement & Orientation</td>
                <td>01 August 2026</td>
                <td>
                  <span className="pixel-badge">Academic Start</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">Mid-Term Examinations</td>
                <td>15 September 2026</td>
                <td>
                  <span className="pixel-badge pixel-badge-gold">Examination</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">EduPixel Annual Hackathon</td>
                <td>10 October 2026</td>
                <td>
                  <span className="pixel-badge pixel-badge-blue">Campus Event</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">Winter Recess & Festival Holidays</td>
                <td>20 December 2026</td>
                <td>
                  <span className="pixel-badge">Vacation</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">End-Semester Final Examinations</td>
                <td>10 January 2027</td>
                <td>
                  <span className="pixel-badge pixel-badge-gold">Final Exams</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">Semester Conclusion & Result Declaration</td>
                <td>30 January 2027</td>
                <td>
                  <span className="pixel-badge">Conclusion</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
