import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'

export default function AdminProfile() {
  return (
    <>
      <PageBanner
        badge="Faculty & Guildmaster Account"
        badgeClass="pixel-badge pixel-badge-blue"
        title="Teacher Profile"
        titleClass="text-secondary"
        subtitle="Faculty details, department assignments, and class attendance management controls."
      >
        <Link to="/admin/classes" className="btn-pixel btn-pixel-secondary">
          Manage Attendance &rarr;
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Profile Card */}
          <div className="pixel-card bg-surface-container-low text-center">
            <div className="w-24 h-24 bg-secondary text-white text-4xl font-bold flex items-center justify-center mx-auto mb-4 pixel-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              RK
            </div>
            <h2 className="text-3xl font-bold text-on-surface mb-1" id="display-admin-name">
              Dr. Rajesh Kumar
            </h2>
            <p className="text-secondary font-bold text-lg mb-3">Senior Faculty & Head Class Advisor</p>

            <div className="space-y-2 text-left bg-surface p-4 border-2 border-on-surface font-mono text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <p>
                <strong>Employee ID:</strong> EMP-9021
              </p>
              <p>
                <strong>Department:</strong> Mathematics & CS
              </p>
              <p>
                <strong>Role:</strong>{' '}
                <span className="pixel-badge pixel-badge-blue text-xs">Faculty Administrator</span>
              </p>
            </div>
          </div>

          {/* Right Faculty Dossier */}
          <div className="md:col-span-2 pixel-card bg-surface-container-lowest">
            <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
              <h3 className="text-3xl font-bold text-secondary uppercase">Faculty & Administrative Information</h3>
              <span className="pixel-badge pixel-badge-blue">Verified Faculty</span>
            </div>

            <table className="pixel-table">
              <tbody>
                <tr>
                  <td className="font-bold bg-surface-container-highest w-1/3">Full Name</td>
                  <td>Dr. Rajesh Kumar</td>
                </tr>
                <tr>
                  <td className="font-bold bg-surface-container-highest">Username</td>
                  <td>admin</td>
                </tr>
                <tr>
                  <td className="font-bold bg-surface-container-highest">User Role</td>
                  <td>
                    <span className="pixel-badge pixel-badge-blue">Teacher / Administrator</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-bold bg-surface-container-highest">Department</td>
                  <td>Department of Mathematics & Computer Science</td>
                </tr>
                <tr>
                  <td className="font-bold bg-surface-container-highest">Assigned Subjects</td>
                  <td>Mathematics III & Data Structures</td>
                </tr>
                <tr>
                  <td className="font-bold bg-surface-container-highest">Email Address</td>
                  <td>rajesh.kumar@edupixel.edu</td>
                </tr>
                <tr>
                  <td className="font-bold bg-surface-container-highest">Contact Phone</td>
                  <td>+91 98123 45678</td>
                </tr>
                <tr>
                  <td className="font-bold bg-surface-container-highest">Office Location</td>
                  <td>Room 402, Academic Block A</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  )
}
