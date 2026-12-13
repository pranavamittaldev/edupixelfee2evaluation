// The title strip at the top of every portal page.
// children = the buttons on the right (e.g. "Back to Dashboard").
export default function PageBanner({
  badge,
  badgeClass = 'pixel-badge',
  title,
  titleClass = 'text-primary',
  subtitle,
  children,
}) {
  return (
    <div className="bg-surface-container border-b-4 border-on-surface p-6 shadow-[0px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          {badge && <span className={`${badgeClass} mb-1`}>{badge}</span>}
          <h1 className={`text-4xl ${titleClass} font-bold uppercase`}>{title}</h1>
          {subtitle && <p className="text-on-surface-variant text-lg">{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  )
}
