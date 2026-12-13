import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'

export default function AcademicProfile() {
  return (
    <>
      <PageBanner
        badge="Student Academic Profile"
        title="Academic Profile & Records"
        subtitle="Personal Information, Academic History, Program Details, and Honor Achievements."
      >
        <Link to="/student" className="btn-pixel">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Section 1: Personal Information */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">1. Personal Information</h3>
            <span className="pixel-badge">Verified Identity</span>
          </div>
          <table className="pixel-table">
            <tbody>
              <tr>
                <td className="font-bold bg-surface-container-highest w-1/3">Full Name</td>
                <td>Arjun Sharma</td>
              </tr>
              <tr>
                <td className="font-bold bg-surface-container-highest">Date of Birth</td>
                <td>14 March 2005</td>
              </tr>
              <tr>
                <td className="font-bold bg-surface-container-highest">Blood Group</td>
                <td>O+ Positive</td>
              </tr>
              <tr>
                <td className="font-bold bg-surface-container-highest">Email Address</td>
                <td>arjun.sharma@edupixel.edu</td>
              </tr>
              <tr>
                <td className="font-bold bg-surface-container-highest">Parent / Guardian Contact</td>
                <td>Mr. Ramesh Sharma (+91 98765 11223)</td>
              </tr>
              <tr>
                <td className="font-bold bg-surface-container-highest">Residential Address</td>
                <td>House 42, Academic Town, City Campus Area</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Section 2: Academic History */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-secondary uppercase">2. Academic History</h3>
            <span className="pixel-badge pixel-badge-blue">Past Performance</span>
          </div>
          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '35%' }}>Academic Qualification / Semester</th>
                <th style={{ width: '35%' }}>Institution / Board</th>
                <th style={{ width: '30%' }}>Score / SGPA</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">Semester 1 (B.Tech CSE)</td>
                <td>EduPixel Academy</td>
                <td>
                  <span className="pixel-badge pixel-badge-gold">8.4 / 10 SGPA</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">Semester 2 (B.Tech CSE)</td>
                <td>EduPixel Academy</td>
                <td>
                  <span className="pixel-badge pixel-badge-gold">8.6 / 10 SGPA</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">Class XII (Senior Secondary Board)</td>
                <td>Central Board of Education</td>
                <td>
                  <span className="pixel-badge">94.2% Marks</span>
                </td>
              </tr>
              <tr>
                <td className="font-bold">Class X (Secondary School Board)</td>
                <td>Central Board of Education</td>
                <td>
                  <span className="pixel-badge">96.0% Marks</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Section 3: Program Details & Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="pixel-card bg-surface-container-low">
            <h3 className="text-2xl font-bold text-primary uppercase mb-3 border-b-2 border-on-surface pb-2">
              3. Program Details
            </h3>
            <div className="space-y-2 font-mono text-sm">
              <p>
                <strong>Degree Course:</strong> Bachelor of Technology (B.Tech)
              </p>
              <p>
                <strong>Specialization:</strong> Computer Science & Engineering
              </p>
              <p>
                <strong>Batch Duration:</strong> 2024 – 2028 (4 Years)
              </p>
              <p>
                <strong>Academic Advisor:</strong> Dr. Rajesh Kumar
              </p>
              <p>
                <strong>Current Semester:</strong> 3rd Semester (Active)
              </p>
            </div>
          </div>

          <div className="pixel-card bg-surface-container-low">
            <h3 className="text-2xl font-bold text-on-bg uppercase mb-3 border-b-2 border-on-surface pb-2">
              4. Achievements & Honors
            </h3>
            <div className="space-y-2 font-mono text-sm">
              <p>
                🏆 <strong>Dean's Merit Scholar List</strong> (2025 & 2026)
              </p>
              <p>
                ⚔️ <strong>LeetCode Algo Knight</strong> (Top 4.5% Global)
              </p>
              <p>
                📜 <strong>1st Place</strong> - Campus Hackathon 2026
              </p>
              <p>
                ⚽ <strong>Inter-College Football Captain</strong> (2025)
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
