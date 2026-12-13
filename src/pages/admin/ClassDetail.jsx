import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { CLASSES, ROSTER } from '../../data/classes'

const BADGE = { '': 'pixel-badge', blue: 'pixel-badge pixel-badge-blue', gold: 'pixel-badge pixel-badge-gold' }

export default function ClassDetail() {
  // Read the :classId part of the address, e.g. /admin/classes/10-A -> "10-A"
  const { classId } = useParams()
  const cls = CLASSES.find((c) => c.id === classId)

  const [rollQuery, setRollQuery] = useState('')
  // useRef points at the highlighted <tr> so we can scroll to it
  const matchRowRef = useRef(null)

  const rollNumber = parseInt(rollQuery, 10)
  const matchedStudent = ROSTER.find((s) => s.roll === rollNumber)
  const notFound = rollQuery.trim() !== '' && !matchedStudent

  // When a new match appears, scroll it into view
  useEffect(() => {
    matchRowRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [matchedStudent])

  // Unknown class in the address
  if (!cls) {
    return (
      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        <div className="pixel-card text-center">
          <h1 className="text-3xl font-bold text-secondary uppercase mb-2">Class not found</h1>
          <p className="mb-4">There is no class called &quot;{classId}&quot;.</p>
          <Link to="/admin/classes" className="btn-pixel btn-pixel-secondary">
            &larr; Back to Class Selection
          </Link>
        </div>
      </main>
    )
  }

  return (
    <>
      <PageBanner
        badge="Student Attendance Roster"
        badgeClass="pixel-badge pixel-badge-blue"
        title={cls.name}
        titleClass="text-secondary"
        subtitle="Class attendance records and instant roll number lookup for enrolled students."
      >
        <Link to="/admin/classes" className="btn-pixel btn-pixel-secondary">
          &larr; Back to Class Selection
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        {/* Roll number search */}
        <div className="pixel-card bg-surface-container-low mb-6">
          <label htmlFor="roll-search" className="block text-secondary font-bold uppercase mb-1">
            Search Student by Roll Number
          </label>
          <div className="flex gap-4">
            <input
              type="text"
              id="roll-search"
              className="pixel-input mb-0"
              placeholder="Enter Roll No. (e.g. 1, 15, 24)"
              value={rollQuery}
              onChange={(e) => setRollQuery(e.target.value)}
            />
          </div>
          {notFound && (
            <div className="mt-2 text-error font-mono font-bold">⚠️ No student found with this roll number in this section.</div>
          )}
        </div>

        {/* Roster */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-secondary uppercase">Attendance Roster for {cls.name}</h3>
            <span className="pixel-badge pixel-badge-blue">{cls.students} Enrolled Students</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '20%' }}>Roll No.</th>
                <th style={{ width: '55%' }}>Student Name</th>
                <th style={{ width: '25%' }}>Attendance Record</th>
              </tr>
            </thead>
            <tbody>
              {ROSTER.map((student) => {
                const isMatch = student === matchedStudent
                return (
                  <tr key={student.roll} ref={isMatch ? matchRowRef : null} className={isMatch ? 'highlight-row' : ''}>
                    <td>
                      <strong>{String(student.roll).padStart(3, '0')}</strong>
                    </td>
                    <td>{student.name}</td>
                    <td>
                      <span className={BADGE[student.color]}>{student.attendance}%</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
