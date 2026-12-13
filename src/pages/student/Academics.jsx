import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'

export default function Academics() {
  return (
    <>
      <PageBanner
        badge="Select Academic Quest"
        title="Academics Menu"
        subtitle="Select a category below to inspect academic records and schedules."
      ></PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 1. Grades Card */}
          <Link
            to="/student/grades"
            className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
          >
            <div>
              <div className="w-16 h-16 bg-primary text-white text-3xl flex items-center justify-center mb-4 pixel-border">
                📊
              </div>
              <h2 className="text-3xl font-bold text-primary mb-2">Grades</h2>
              <p className="text-on-surface-variant">Semester SGPA, cumulative CGPA, and subject grade breakdown.</p>
            </div>
            <div className="mt-6 font-mono text-sm font-bold text-primary flex items-center gap-1">
              View Grades &rarr;
            </div>
          </Link>

          {/* 2. Certificates Card */}
          <Link
            to="/student/certificates"
            className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
          >
            <div>
              <div className="w-16 h-16 bg-secondary text-white text-3xl flex items-center justify-center mb-4 pixel-border">
                📜
              </div>
              <h2 className="text-3xl font-bold text-secondary mb-2">Certificates</h2>
              <p className="text-on-surface-variant">
                Issued digital records, official letters, and RPG achievement badges.
              </p>
            </div>
            <div className="mt-6 font-mono text-sm font-bold text-secondary flex items-center gap-1">
              Inspect Badges &rarr;
            </div>
          </Link>

          {/* 3. Subjects Card */}
          <Link
            to="/student/subjects"
            className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
          >
            <div>
              <div className="w-16 h-16 bg-tertiary-container text-white text-3xl flex items-center justify-center mb-4 pixel-border">
                📚
              </div>
              <h2 className="text-3xl font-bold text-tertiary mb-2">Subjects</h2>
              <p className="text-on-surface-variant">
                Enrolled courses, credit weightage, faculty roster, and syllabus progress.
              </p>
            </div>
            <div className="mt-6 font-mono text-sm font-bold text-tertiary flex items-center gap-1">
              Course List &rarr;
            </div>
          </Link>

          {/* 4. Timetable Card */}
          <Link
            to="/student/timetable"
            className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
          >
            <div>
              <div className="w-16 h-16 bg-primary-container text-white text-3xl flex items-center justify-center mb-4 pixel-border">
                📅
              </div>
              <h2 className="text-3xl font-bold text-primary mb-2">Timetable</h2>
              <p className="text-on-surface-variant">Weekly lecture schedule, lab slots, and classroom locations.</p>
            </div>
            <div className="mt-6 font-mono text-sm font-bold text-primary flex items-center gap-1">
              Class Schedule &rarr;
            </div>
          </Link>

          {/* 5. Attendance Card */}
          <Link
            to="/student/attendance"
            className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
          >
            <div>
              <div className="w-16 h-16 bg-secondary-container text-white text-3xl flex items-center justify-center mb-4 pixel-border">
                📝
              </div>
              <h2 className="text-3xl font-bold text-secondary mb-2">Attendance</h2>
              <p className="text-on-surface-variant">Subject-wise attendance percentages, present logs, and alerts.</p>
            </div>
            <div className="mt-6 font-mono text-sm font-bold text-secondary flex items-center gap-1">
              Attendance Matrix &rarr;
            </div>
          </Link>

          {/* 6. Academic Calendar Card */}
          <Link
            to="/student/calendar"
            className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
          >
            <div>
              <div
                className="w-16 h-16 bg-gold-accent text-on-bg text-3xl flex items-center justify-center mb-4 pixel-border"
                style={{ backgroundColor: '#d4a73e' }}
              >
                🗓️
              </div>
              <h2 className="text-3xl font-bold text-on-bg mb-2">Calendar</h2>
              <p className="text-on-surface-variant">
                Semester dates, examination schedules, holidays, and quest deadlines.
              </p>
            </div>
            <div className="mt-6 font-mono text-sm font-bold text-on-bg flex items-center gap-1">
              Event Timeline &rarr;
            </div>
          </Link>
        </div>
      </main>
    </>
  )
}
