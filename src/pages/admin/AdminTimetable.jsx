import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useToast } from '../../context/ToastContext'

export default function AdminTimetable() {
  const showToast = useToast()

  function saveTimetable(event) {
    event.preventDefault()
    showToast('✓ Timetable updated and published to student portals!', 'success')
  }
  return (
    <>
      <PageBanner
        badge="Faculty Schedule Editor"
        badgeClass="pixel-badge pixel-badge-blue"
        title="Timetable Update Manager"
        titleClass="text-secondary"
        subtitle="Modify class lecture slots, re-assign rooms, and publish updated timetables."
      >
        <Link to="/admin" className="btn-pixel btn-pixel-secondary">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-6">
        {/* Class Selector */}
        <div className="pixel-card bg-surface-container-low">
          <label htmlFor="select-class-group" className="block font-bold text-secondary text-sm uppercase mb-1">
            Select Class Group to Edit Schedule
          </label>
          <select
            id="select-class-group"
            className="pixel-input mb-0"
            onChange={(e) => showToast('Loaded timetable schedule for ' + e.target.value, 'info')}
          >
            <option value="Class 10 - Section A">Class 10 - Section A (Mathematics & Data Structures)</option>
            <option value="Class 10 - Section B">Class 10 - Section B (Mathematics III)</option>
            <option value="Class 11 - Section A">Class 11 - Section A (Physics Lab)</option>
            <option value="Class 12 - Section A">Class 12 - Section A (Advanced Calculus)</option>
          </select>
        </div>

        {/* Timetable Edit Matrix */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-secondary uppercase">Edit Time Slots & Room Allocations</h3>
            <span className="pixel-badge pixel-badge-gold">Live Editing Mode</span>
          </div>

          <form onSubmit={saveTimetable} className="space-y-4">
            <table className="pixel-table">
              <thead>
                <tr>
                  <th style={{ width: '25%' }}>Time Slot</th>
                  <th style={{ width: '25%' }}>Subject Assigned</th>
                  <th style={{ width: '25%' }}>Faculty / Instructor</th>
                  <th style={{ width: '25%' }}>Hall / Room Allocation</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-bold bg-surface-container-highest">09:00 AM - 10:00 AM</td>
                  <td>
                    <input type="text" className="pixel-input text-xs mb-0 py-1" defaultValue="Mathematics III" />
                  </td>
                  <td>
                    <input type="text" className="pixel-input text-xs mb-0 py-1" defaultValue="Dr. Rajesh Kumar" />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="pixel-input text-xs mb-0 py-1"
                      defaultValue="Hall 302 (Academic Block)"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="font-bold bg-surface-container-highest">10:00 AM - 11:00 AM</td>
                  <td>
                    <input type="text" className="pixel-input text-xs mb-0 py-1" defaultValue="Technical English" />
                  </td>
                  <td>
                    <input type="text" className="pixel-input text-xs mb-0 py-1" defaultValue="Dr. Sarah Kaur" />
                  </td>
                  <td>
                    <input type="text" className="pixel-input text-xs mb-0 py-1" defaultValue="Hall 305 (Main Block)" />
                  </td>
                </tr>
                <tr>
                  <td className="font-bold bg-surface-container-highest">11:00 AM - 12:00 PM</td>
                  <td>
                    <input
                      type="text"
                      className="pixel-input text-xs mb-0 py-1"
                      defaultValue="CS Data Structures Lab"
                    />
                  </td>
                  <td>
                    <input type="text" className="pixel-input text-xs mb-0 py-1" defaultValue="Prof. Sunita Sharma" />
                  </td>
                  <td>
                    <input type="text" className="pixel-input text-xs mb-0 py-1" defaultValue="Computer Lab 1" />
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="flex justify-end gap-3 pt-4">
              <button type="submit" className="btn-pixel py-3 text-lg">
                💾 Save & Publish Timetable Update
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  )
}
