import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAyAwDeiR8e0p7acYmHXkvdPGRjnmaRcu5Hsz-1_h95K-otNmfoK9nhBM65wWwRXYCV2YUhR-Ac1QW3HwEhNp4c1JomiKVzHRl0_LYIfhGQS-LBvKI6EMcufIVjf5iaqIp9ISeJYqe4a0qO6NSX76lB2r6zs4ZdY9JAB8-Cz_OgyuJao3Ez3Fdwzp8MoH1SObD9oPD29JaWbp8livaRsE0N3F9Z5fS8sl4f8FhOdPB5rDNJmjjOfQ0LRR0AI2VEMiSv_1w'
const DIAGRAM_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBiwuuUMlusrEdB77KRxsQWeTk_Hr7mesj2qL6EebPLSTI6UG5pE_Ra88reV629VpcUCNnTHzDmz593xIQN3E_rm4VEoBIrqp1TgspbEyMz2wlbA_iJvYlrYstamYVArbjrcSjaBPxDQoiQeudzjPRN4H28R66MvwDKncXr-qGuiYsoU88bUiNHDfvKfMvMm0lMMJ8GpE3czyXURLpVRFUrk3tESFvcPmdg-QRgdMEePp5dHijcdbelTA'

// The 9 feature cards. "admin: true" sends the card to the faculty login.
const FEATURES = [
  { icon: 'event_available', title: 'Attendance Tracker' },
  { icon: 'workspace_premium', title: 'Gradebook & SGPA' },
  { icon: 'payments', title: 'Fee Portal' },
  { icon: 'folder_shared', title: 'Document Vault' },
  { icon: 'assignment_turned_in', title: 'Leave Requests' },
  { icon: 'campaign', title: 'Announcements' },
  { icon: 'military_tech', title: 'LeetCode Leaderboard', admin: true },
  { icon: 'medical_services', title: 'Leave Manager', admin: true },
  { icon: 'groups', title: 'Attendance Roster', admin: true },
]

// The green / blue "ornate" pixel button from the hero section
function OrnateButton({ to, color, children }) {
  return (
    <Link to={to} className={`ornate-btn ornate-btn-${color} hover:-translate-y-1 transition-transform`}>
      <div className="ornate-corner corner-tl"></div>
      <div className="ornate-corner corner-tr"></div>
      <div className="ornate-corner corner-bl"></div>
      <div className="ornate-corner corner-br"></div>
      <div className="ornate-btn-inner px-6 py-3 pixel-border">
        <span className="text-xl md:text-3xl text-white tracking-widest pixel-text-shadow uppercase font-headline-lg">
          {children}
        </span>
      </div>
    </Link>
  )
}

export default function Landing() {
  return (
    <>
      <Navbar />

      <main className="flex-grow flex flex-col items-center" id="home">
        {/* Hero section */}
        <section
          className="w-full relative min-h-[440px] md:min-h-[640px] flex flex-col items-center justify-center overflow-hidden hero-bg-gradient"
          style={{ backgroundImage: `url('${HERO_IMAGE}')`, backgroundSize: 'cover', backgroundPosition: 'center center' }}
        >
          <div className="z-10 text-center px-4 max-w-4xl p-6 flex flex-col items-center w-full">
            <img
              src="/logo.png"
              alt="EduPixel Logo"
              className="w-60 md:w-80 max-w-full mb-4 rounded-2xl border-4 border-on-surface shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:scale-105 transition-transform bg-surface p-3"
            />
            <h1 className="font-headline-lg text-3xl md:text-6xl text-white mb-2 tracking-wide pixel-text-shadow leading-tight md:text-7xl">
              Student Profile Management System
            </h1>
            <p className="font-body-lg text-lg md:text-2xl text-white mb-6 tracking-wide pixel-text-shadow max-w-xl">
              A simple platform to organize and manage student profiles and academic information.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs md:max-w-md items-stretch mt-2">
              <OrnateButton to="/login" color="green">
                Student Login
              </OrnateButton>
              <OrnateButton to="/login?role=admin" color="blue">
                Admin Login
              </OrnateButton>
            </div>
            <div className="flex gap-2 mt-6">
              <span className="w-3 h-3 bg-white border-2 border-on-bg rounded-full inline-block"></span>
              <span className="w-3 h-3 bg-primary-fixed border-2 border-on-bg rounded-full inline-block"></span>
              <span className="w-3 h-3 bg-white border-2 border-on-bg rounded-full inline-block opacity-60"></span>
            </div>
          </div>
        </section>

        {/* Features grid: each card goes to the right sign-in */}
        <section className="w-full max-w-5xl px-4 py-8" id="features">
          <div className="text-center mb-8">
            <h2 className="font-headline-md text-3xl md:text-4xl text-primary uppercase tracking-tight mb-1 border-b-4 border-primary inline-block pb-1">
              Our Features
            </h2>
            <p className="text-on-surface-variant text-base mt-2">
              Explore academy tools — click any feature to jump directly to its portal sign-in.
            </p>
          </div>

          <div className="wireframe-features-grid">
            {FEATURES.map((feature) => (
              <Link
                key={feature.title}
                to={feature.admin ? '/login?role=admin' : '/login'}
                className="wireframe-feature-card"
              >
                <span
                  className="material-symbols-outlined wireframe-feature-icon"
                  style={feature.admin ? { color: 'var(--secondary-blue)' } : undefined}
                >
                  {feature.icon}
                </span>
                <span className="wireframe-feature-title">{feature.title}</span>
                {feature.admin ? (
                  <span className="pixel-badge pixel-badge-blue text-[11px] py-0.5 px-2">🛡️ Admin Login</span>
                ) : (
                  <span className="pixel-badge text-[11px] py-0.5 px-2">🎓 Student Login</span>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* Platform diagram */}
        <section className="w-full max-w-5xl px-4 py-6 mb-8">
          <div className="relative w-full aspect-[4/3] md:aspect-[2/1] bg-surface-container rounded-none pixel-border pixel-shadow p-6 flex items-center justify-center overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-100"
              style={{ backgroundImage: `url('${DIAGRAM_IMAGE}')` }}
            ></div>
          </div>
        </section>
      </main>

      <footer className="w-full bg-inverse-surface border-t-4 border-on-surface mt-auto py-8 text-center">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="EduPixel Logo" className="h-9 w-auto object-contain bg-surface/10 p-1 rounded" />
            <span className="brand-logo-text text-2xl uppercase flex items-center">
              <span style={{ color: '#6ba34b' }}>EDU</span>
              <span style={{ color: '#91b6fe' }}>PIXEL</span>
            </span>
          </div>
          <p className="text-inverse-on-surface font-body-md text-sm">
            © 2026 EduPixel Studios | Student Profile Management System
          </p>
          <div className="flex gap-4 text-xs font-mono">
            <a href="#home" className="text-tertiary-fixed underline">
              Home
            </a>
            <a href="#features" className="text-tertiary-fixed underline">
              Features
            </a>
            <Link to="/login" className="text-tertiary-fixed underline">
              Sign In
            </Link>
          </div>
        </div>
      </footer>
    </>
  )
}
