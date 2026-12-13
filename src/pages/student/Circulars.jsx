import PageBanner from '../../components/PageBanner'

export default function Circulars() {
  return (
    <>
      <PageBanner
        badge="Campus Guild Bulletin"
        title="Official Circulars & Notices"
        subtitle="Stay informed with the latest academic announcements, exam schedules, and campus updates."
      ></PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-6">
        {/* Notice 1 */}
        <div className="pixel-card bg-surface-container-lowest flex gap-6 items-start">
          <div className="w-16 h-16 bg-error text-white text-3xl flex items-center justify-center pixel-border shrink-0">
            📅
          </div>
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-2">
              <span className="pixel-badge text-xs bg-error text-white">Urgent Quest Notice</span>
              <span className="font-mono text-sm text-outline font-bold">August 22, 2026</span>
            </div>
            <h3 className="text-2xl font-bold text-on-surface mb-2">Mid-Semester Examination Schedule & Guidelines</h3>
            <p className="text-on-surface-variant leading-relaxed">
              The Mid-Semester Examination schedule for 3rd semester CSE students has been published. Exams commence on
              September 5th. All students must present their pixel ID badges.
            </p>
          </div>
        </div>

        {/* Notice 2 */}
        <div className="pixel-card bg-surface-container-lowest flex gap-6 items-start">
          <div className="w-16 h-16 bg-secondary text-white text-3xl flex items-center justify-center pixel-border shrink-0">
            💳
          </div>
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-2">
              <span className="pixel-badge pixel-badge-blue text-xs">Fees Treasury</span>
              <span className="font-mono text-sm text-outline font-bold">August 20, 2026</span>
            </div>
            <h3 className="text-2xl font-bold text-on-surface mb-2">Semester Tuition Fee Payment Deadline Extension</h3>
            <p className="text-on-surface-variant leading-relaxed">
              The final date for 3rd-semester tuition fee submission without late fine has been extended to August 30th.
              Payments can be submitted via the online student portal.
            </p>
          </div>
        </div>

        {/* Notice 3 */}
        <div className="pixel-card bg-surface-container-lowest flex gap-6 items-start">
          <div
            className="w-16 h-16 bg-gold-accent text-on-bg text-3xl flex items-center justify-center pixel-border shrink-0"
            style={{ backgroundColor: '#d4a73e' }}
          >
            🏆
          </div>
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-2">
              <span className="pixel-badge pixel-badge-gold text-xs">Campus Hackathon</span>
              <span className="font-mono text-sm text-outline font-bold">August 18, 2026</span>
            </div>
            <h3 className="text-2xl font-bold text-on-surface mb-2">
              Annual EduPixel Hackathon & Innovation Challenge
            </h3>
            <p className="text-on-surface-variant leading-relaxed">
              Registrations are now open for the Annual EduPixel Hackathon. Form adventuring guilds of up to 4 members
              and submit project proposals by September 10th.
            </p>
          </div>
        </div>

        {/* Notice 4 */}
        <div className="pixel-card bg-surface-container-lowest flex gap-6 items-start">
          <div className="w-16 h-16 bg-primary text-white text-3xl flex items-center justify-center pixel-border shrink-0">
            📚
          </div>
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-2">
              <span className="pixel-badge text-xs">Academy Library</span>
              <span className="font-mono text-sm text-outline font-bold">August 15, 2026</span>
            </div>
            <h3 className="text-2xl font-bold text-on-surface mb-2">Digital Library & E-Book Access Credentials</h3>
            <p className="text-on-surface-variant leading-relaxed">
              New e-book subscriptions for Computer Science reference material are now accessible. Check your student
              inbox for access keys.
            </p>
          </div>
        </div>
      </main>
    </>
  )
}
