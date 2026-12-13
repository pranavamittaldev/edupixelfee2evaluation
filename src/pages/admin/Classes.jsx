import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { CLASSES } from '../../data/classes'

export default function Classes() {
  return (
    <>
      <PageBanner
        badge="Faculty Class Roster"
        badgeClass="pixel-badge pixel-badge-blue"
        title="Class Attendance Roster"
        titleClass="text-secondary"
        subtitle="Select an assigned class below to view and manage student attendance."
      />

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CLASSES.map((cls) => (
            // Each card links to the dynamic route /admin/classes/:classId
            <Link
              key={cls.id}
              to={`/admin/classes/${cls.id}`}
              className="pixel-card bg-surface-container-low hover:-translate-y-2 transition-transform flex items-center gap-6"
            >
              <div
                className={`w-20 h-20 ${cls.iconClass} text-4xl flex items-center justify-center pixel-border shrink-0`}
                style={cls.iconStyle}
              >
                🏫
              </div>
              <div>
                <span className={`${cls.badgeClass} text-xs mb-1`}>{cls.students} Enrolled Students</span>
                <h3 className={`text-3xl font-bold ${cls.titleClass}`}>{cls.name}</h3>
                <p className="text-on-surface-variant text-sm font-mono mt-1">Click to view student roster & roll search</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </>
  )
}
