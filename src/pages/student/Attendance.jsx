import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'

// A student needs at least 75% in every subject to sit the final exams
const MIN_ATTENDANCE = 75

const SUBJECTS = [
  { name: 'Mathematics III', percent: 92, badge: 'pixel-badge' },
  { name: 'Physics', percent: 87, badge: 'pixel-badge pixel-badge-blue' },
  { name: 'Computer Science & Data Structures', percent: 95, badge: 'pixel-badge pixel-badge-gold' },
  { name: 'Technical English', percent: 90, badge: 'pixel-badge' },
]

export default function Attendance() {
  const total = SUBJECTS.reduce((sum, subject) => sum + subject.percent, 0)
  const average = Math.round(total / SUBJECTS.length)
  const shortSubjects = SUBJECTS.filter((subject) => subject.percent < MIN_ATTENDANCE)
  const isEligible = shortSubjects.length === 0

  return (
    <>
      <PageBanner
        badge="Exam Eligible Status"
        title="Attendance Matrix"
        subtitle="Subject-wise attendance percentage and lecture eligibility summary."
      >
        <Link to="/student/academics" className="btn-pixel">
          &larr; Back to Academics
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Subject Attendance Breakdown</h3>
            <span className="pixel-badge pixel-badge-gold">Overall: {average}%</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '50%' }}>Subject Name</th>
                <th style={{ width: '30%' }}>Attendance Progress</th>
                <th style={{ width: '20%' }}>Percentage</th>
              </tr>
            </thead>
            <tbody>
              {SUBJECTS.map((subject) => (
                <tr key={subject.name}>
                  <td className="font-bold">{subject.name}</td>
                  <td>
                    <div className="pixel-progress-bar">
                      <div className="pixel-progress-fill" style={{ width: `${subject.percent}%` }}></div>
                    </div>
                  </td>
                  <td>
                    <span className={subject.percent < MIN_ATTENDANCE ? 'pixel-badge bg-error text-white' : subject.badge}>
                      {subject.percent}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 p-4 bg-surface-container-low border-2 border-on-surface flex justify-between items-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <span className="font-bold text-lg text-primary">
              {isEligible
                ? 'Eligibility Status: 100% Qualified for Final Term Exams'
                : `Eligibility Status: below ${MIN_ATTENDANCE}% in ${shortSubjects.length} subject(s)`}
            </span>
            <span className="pixel-badge text-base">Overall Average: {average}%</span>
          </div>
        </div>
      </main>
    </>
  )
}
