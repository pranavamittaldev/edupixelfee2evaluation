import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { useToast } from '../../context/ToastContext'

const STARTING_FEEDBACK = [
  {
    id: 1,
    topic: 'Academic Curriculum',
    topicClass: 'pixel-badge pixel-badge-blue',
    title: 'Request for Extra Lab Practice Slots',
    student: 'Arjun Sharma (Roll 101)',
    date: 'Aug 22, 2026',
    text: 'The Data Structures lab sessions are very engaging, but 2 hours per week feels short. Could faculty please enable weekend access to Computer Lab 1 for practice quests?',
    status: 'PENDING',
  },
  {
    id: 2,
    topic: 'Library Infrastructure',
    topicClass: 'pixel-badge pixel-badge-gold',
    title: 'E-Book Portal Credentials Issue',
    student: 'Riya Kapoor (Roll 102)',
    date: 'Aug 21, 2026',
    text: 'Unable to access the Quantum Electronics reference books on the digital library portal with my student ID. Kindly re-verify password reset permissions.',
    status: 'PENDING',
  },
  {
    id: 3,
    topic: 'Campus Canteen',
    topicClass: 'pixel-badge',
    title: 'Cafeteria Digital Payment Reader',
    student: 'Priya Singh (Roll 202)',
    date: 'Aug 19, 2026',
    text: 'The QR payment scanner at counter 2 was failing during rush hours. Thank you for installing the high-speed optical reader.',
    status: 'RESOLVED',
    resolvedNote: '✓ Action Completed on Aug 20 by Dr. Rajesh Kumar',
  },
  {
    id: 4,
    topic: 'Classroom Amenities',
    topicClass: 'pixel-badge pixel-badge-blue',
    title: 'Projector Replacement in Hall 302',
    student: 'Vikram Malhotra (Roll 401)',
    date: 'Aug 15, 2026',
    text: 'Projector HDMI port in Hall 302 was loose. IT department replaced the cable and display unit.',
    status: 'RESOLVED',
    resolvedNote: '✓ Action Completed on Aug 16 by Dr. Rajesh Kumar',
  },
]

export default function Feedback() {
  const showToast = useToast()
  const [items, setItems] = useState(STARTING_FEEDBACK)
  const [filter, setFilter] = useState('ALL') // 'ALL' | 'PENDING' | 'RESOLVED'

  const pendingCount = items.filter((item) => item.status === 'PENDING').length
  const visibleItems = filter === 'ALL' ? items : items.filter((item) => item.status === filter)

  function markResolved(id) {
    setItems(items.map((item) => (item.id === id ? { ...item, status: 'RESOLVED', justResolved: true } : item)))
  }

  return (
    <>
      <PageBanner
        badge="Student Communication Vault"
        badgeClass="pixel-badge pixel-badge-blue"
        title="Student Feedback & Reviews"
        titleClass="text-secondary"
        subtitle="Inspect, review, and respond to student inquiries, course reviews, and campus suggestions."
      >
        <Link to="/admin" className="btn-pixel btn-pixel-secondary">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-6">
        {/* Filter buttons */}
        <div className="flex flex-wrap gap-3 justify-between items-center bg-surface-container-low p-4 border-4 border-on-surface shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <span className="font-bold text-lg text-secondary">Feedback Filter & Inbox Status</span>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setFilter('ALL')} className="btn-pixel py-1 text-xs">
              All Items ({items.length})
            </button>
            <button onClick={() => setFilter('PENDING')} className="btn-pixel btn-pixel-secondary py-1 text-xs">
              Pending ({pendingCount})
            </button>
            <button
              onClick={() => setFilter('RESOLVED')}
              className="btn-pixel py-1 text-xs bg-gold-accent text-on-bg"
              style={{ backgroundColor: '#d4a73e' }}
            >
              Resolved ({items.length - pendingCount})
            </button>
          </div>
        </div>

        {/* Feedback cards */}
        <div className="space-y-6">
          {visibleItems.map((item) => (
            <div key={item.id} className="pixel-card bg-surface-container-lowest">
              <div className="flex justify-between items-start mb-3 pb-2 border-b-2 border-on-surface">
                <div>
                  <span className={item.topicClass}>{item.topic}</span>
                  <h3 className="text-2xl font-bold text-on-surface mt-1">{item.title}</h3>
                  <p className="text-xs font-mono text-outline">
                    Submitted by: <strong>{item.student}</strong> | {item.date}
                  </p>
                </div>
                {item.status === 'PENDING' ? (
                  <span className="pixel-badge text-xs bg-error text-white">Pending Review</span>
                ) : (
                  <span className="pixel-badge text-xs bg-primary text-white">Resolved & Closed</span>
                )}
              </div>
              <p className="text-on-surface-variant leading-relaxed mb-4">&quot;{item.text}&quot;</p>

              {item.resolvedNote ? (
                <div className="text-xs font-mono text-primary font-bold">{item.resolvedNote}</div>
              ) : (
                <div className="flex gap-3">
                  {item.justResolved ? (
                    <button disabled className="btn-pixel text-xs py-2 opacity-50 cursor-not-allowed">
                      ✓ Resolved
                    </button>
                  ) : (
                    <button onClick={() => markResolved(item.id)} className="btn-pixel text-xs py-2">
                      Mark as Resolved
                    </button>
                  )}
                  <button
                    onClick={() =>
                      showToast(`Response notification dispatched to ${item.student.split(' (')[0]}.`, 'success')
                    }
                    className="btn-pixel btn-pixel-secondary text-xs py-2"
                  >
                    Send Student Response
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </>
  )
}
