import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'

export default function AdminDashboard() {
  return (
    <>
      <PageBanner
        badge="Faculty & Guildmaster Command Center"
        badgeClass="pixel-badge pixel-badge-blue"
        title="Welcome, Dr. Rajesh Kumar!"
        titleClass="text-secondary"
        subtitle="Manage class rosters, approve leave requests, inspect LeetCode rankings, and communicate with higher authorities."
      >
        <div className="flex gap-3">
          <Link to="/admin/search" className="btn-pixel btn-pixel-secondary">
            🔍 Search Students
          </Link>
          <Link to="/admin/activity" className="btn-pixel">
            📜 Edit Log
          </Link>
        </div>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Quick Administrative Control Launcher Grid */}
        <div>
          <h2 className="text-3xl font-bold text-secondary uppercase mb-4 border-b-4 border-on-surface pb-2">
            🛠️ Administrative Management Tools
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Tool 1: Multi-Filter Search */}
            <Link
              to="/admin/search"
              className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 bg-secondary text-white text-3xl flex items-center justify-center mb-3 pixel-border">
                  🔍
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-1">Student Search</h3>
                <p className="text-xs text-on-surface-variant">Filter by Group, Roll No, and Grade CGPA.</p>
              </div>
              <div className="mt-4 text-xs font-mono font-bold text-secondary">Open Search Engine &rarr;</div>
            </Link>

            {/* Tool 2: Medical & Duty Leaves */}
            <Link
              to="/admin/leaves"
              className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-14 h-14 bg-error text-white text-3xl flex items-center justify-center mb-3 pixel-border"
                  style={{ backgroundColor: '#ba1a1a' }}
                >
                  🩺
                </div>
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-2xl font-bold text-on-surface">Approve Leaves</h3>
                  <span className="pixel-badge bg-error text-white text-xs">3 Pending</span>
                </div>
                <p className="text-xs text-on-surface-variant">Approve or reject medical & duty leave requests.</p>
              </div>
              <div className="mt-4 text-xs font-mono font-bold text-error">Review Applications &rarr;</div>
            </Link>

            {/* Tool 3: Student Feedback */}
            <Link
              to="/admin/feedback"
              className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-14 h-14 bg-gold-accent text-on-bg text-3xl flex items-center justify-center mb-3 pixel-border"
                  style={{ backgroundColor: '#d4a73e' }}
                >
                  💬
                </div>
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-2xl font-bold text-on-surface">Student Feedback</h3>
                  <span className="pixel-badge pixel-badge-gold text-xs">2 New</span>
                </div>
                <p className="text-xs text-on-surface-variant">Read student reviews & send responses.</p>
              </div>
              <div className="mt-4 text-xs font-mono font-bold text-on-bg">Open Feedback Inbox &rarr;</div>
            </Link>

            {/* Tool 4: Timetable Editor */}
            <Link
              to="/admin/timetable"
              className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 bg-primary text-white text-3xl flex items-center justify-center mb-3 pixel-border">
                  📅
                </div>
                <h3 className="text-2xl font-bold text-primary mb-1">Timetable Editor</h3>
                <p className="text-xs text-on-surface-variant">Update class lecture slots & hall allocations.</p>
              </div>
              <div className="mt-4 text-xs font-mono font-bold text-primary">Manage Timetable &rarr;</div>
            </Link>

            {/* Tool 5: Escalations & Higher Authorities */}
            <Link
              to="/admin/escalations"
              className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 bg-tertiary text-white text-3xl flex items-center justify-center mb-3 pixel-border">
                  🚨
                </div>
                <h3 className="text-2xl font-bold text-tertiary mb-1">Raise Concern</h3>
                <p className="text-xs text-on-surface-variant">Escalate issues & view Principal/Dean directory.</p>
              </div>
              <div className="mt-4 text-xs font-mono font-bold text-tertiary">Higher Authorities &rarr;</div>
            </Link>

            {/* Tool 6: LeetCode Ranking */}
            <Link
              to="/admin/leaderboard"
              className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-14 h-14 bg-gold-accent text-on-bg text-3xl flex items-center justify-center mb-3 pixel-border"
                  style={{ backgroundColor: '#d4a73e' }}
                >
                  🏆
                </div>
                <h3 className="text-2xl font-bold text-on-bg mb-1">LeetCode Leaderboard</h3>
                <p className="text-xs text-on-surface-variant">Top student programmers & contest ratings.</p>
              </div>
              <div className="mt-4 text-xs font-mono font-bold text-on-bg">View Leaderboard &rarr;</div>
            </Link>

            {/* Tool 7: Documents Pending */}
            <Link
              to="/admin/documents"
              className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 bg-secondary text-white text-3xl flex items-center justify-center mb-3 pixel-border">
                  📄
                </div>
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-2xl font-bold text-secondary">Pending Docs</h3>
                  <span className="pixel-badge pixel-badge-blue text-xs">3 Missing</span>
                </div>
                <p className="text-xs text-on-surface-variant">Track unverified enrollment certificates.</p>
              </div>
              <div className="mt-4 text-xs font-mono font-bold text-secondary">Pending Matrix &rarr;</div>
            </Link>

            {/* Tool 8: Activity Log */}
            <Link
              to="/admin/activity"
              className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 bg-primary text-white text-3xl flex items-center justify-center mb-3 pixel-border">
                  📜
                </div>
                <h3 className="text-2xl font-bold text-primary mb-1">Activity Edit Log</h3>
                <p className="text-xs text-on-surface-variant">Audit trail of administrative actions.</p>
              </div>
              <div className="mt-4 text-xs font-mono font-bold text-primary">View System Trail &rarr;</div>
            </Link>
          </div>
        </div>

        {/* Assigned Class Sections Section */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-secondary uppercase">Assigned Class Sections</h3>
            <Link to="/admin/classes" className="btn-pixel btn-pixel-secondary text-xs">
              Full Class List &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-surface-container-low border-2 border-on-surface shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-xl font-bold text-secondary">Class 10 - Section A</h4>
                <span className="pixel-badge text-xs">35 Students</span>
              </div>
              <p className="text-xs font-mono text-on-surface-variant">Hall 201 | Mon, Wed, Fri (09:00 AM)</p>
              <a
                href="class-detail.html?class=10-A"
                className="btn-pixel btn-pixel-secondary w-full text-center mt-3 text-xs"
              >
                Attendance Roster
              </a>
            </div>

            <div className="p-4 bg-surface-container-low border-2 border-on-surface shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-xl font-bold text-primary">Class 10 - Section B</h4>
                <span className="pixel-badge pixel-badge-gold text-xs">32 Students</span>
              </div>
              <p className="text-xs font-mono text-on-surface-variant">Hall 204 | Tue, Thu (11:15 AM)</p>
              <a href="class-detail.html?class=10-B" className="btn-pixel w-full text-center mt-3 text-xs">
                Attendance Roster
              </a>
            </div>

            <div className="p-4 bg-surface-container-low border-2 border-on-surface shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-xl font-bold text-tertiary">Class 12 - Section A</h4>
                <span className="pixel-badge pixel-badge-blue text-xs">28 Students</span>
              </div>
              <p className="text-xs font-mono text-on-surface-variant">Room 301 | Mon, Wed (02:00 PM)</p>
              <a
                href="class-detail.html?class=12-A"
                className="btn-pixel btn-pixel-secondary w-full text-center mt-3 text-xs"
              >
                Attendance Roster
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
