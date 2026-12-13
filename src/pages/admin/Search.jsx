import { memo, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { GRADE_OPTIONS, GROUP_OPTIONS, STUDENTS } from '../../data/students'

// React.memo: a row only re-renders when its own student changes,
// not every time a letter is typed in the filter box
const StudentRow = memo(function StudentRow({ student }) {
  return (
    <tr>
      <td className="font-bold">{student.roll}</td>
      <td className="font-bold">{student.name}</td>
      <td>
        <span className={student.groupBadge}>Class {student.group}</span>
      </td>
      <td>
        <span className={student.gpaBadge}>{student.gpa} / 10</span>
      </td>
      <td>
        <Link to={`/admin/classes/${student.group}`} className="btn-pixel py-1 text-xs">
          View Class
        </Link>
      </td>
    </tr>
  )
})

export default function Search() {
  // The three filters (controlled inputs)
  const [group, setGroup] = useState('ALL')
  const [query, setQuery] = useState('')
  const [minGrade, setMinGrade] = useState('ALL')

  // useMemo: only re-filter when one of the filters changes
  const results = useMemo(() => {
    const text = query.trim().toLowerCase()
    return STUDENTS.filter((student) => {
      const matchGroup = group === 'ALL' || student.group === group
      const matchText = !text || student.roll.includes(text) || student.name.toLowerCase().includes(text)
      const matchGrade = minGrade === 'ALL' || student.gpa >= parseFloat(minGrade)
      return matchGroup && matchText && matchGrade
    })
  }, [group, query, minGrade])

  return (
    <>
      <PageBanner
        badge="Faculty Search Engine"
        badgeClass="pixel-badge pixel-badge-blue"
        title="Multi-Option Student Search"
        titleClass="text-secondary"
        subtitle="Filter student dossiers simultaneously by Group / Class Section, Roll Number, and Grade CGPA."
      >
        <Link to="/admin" className="btn-pixel btn-pixel-secondary">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        {/* Filters */}
        <div className="pixel-card bg-surface-container-low mb-8">
          <h3 className="text-2xl font-bold text-secondary uppercase mb-4 border-b-2 border-on-surface pb-2">
            🔍 Search & Filter Criteria
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="filter-group" className="block font-bold text-on-surface text-sm uppercase mb-1">
                Group / Class Section
              </label>
              <select id="filter-group" className="pixel-input mb-0" value={group} onChange={(e) => setGroup(e.target.value)}>
                {GROUP_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-roll" className="block font-bold text-on-surface text-sm uppercase mb-1">
                Roll Number / Name
              </label>
              <input
                type="text"
                id="filter-roll"
                className="pixel-input mb-0"
                placeholder="e.g. 101, 005, Arjun..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="filter-grade" className="block font-bold text-on-surface text-sm uppercase mb-1">
                Grade / CGPA Tier
              </label>
              <select
                id="filter-grade"
                className="pixel-input mb-0"
                value={minGrade}
                onChange={(e) => setMinGrade(e.target.value)}
              >
                {GRADE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-secondary uppercase">Filtered Student Dossiers</h3>
            <span className="pixel-badge pixel-badge-blue">Showing {results.length} Students</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '15%' }}>Roll No.</th>
                <th style={{ width: '30%' }}>Student Name</th>
                <th style={{ width: '20%' }}>Group / Section</th>
                <th style={{ width: '15%' }}>GPA Grade</th>
                <th style={{ width: '20%' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {results.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-on-surface-variant font-mono">
                    No students match these filters.
                  </td>
                </tr>
              )}
              {results.map((student) => (
                <StudentRow key={student.roll} student={student} />
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  )
}
