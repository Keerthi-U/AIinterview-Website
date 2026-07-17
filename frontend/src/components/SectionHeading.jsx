import { Link } from 'react-router-dom'

// Generic section heading with the small pill badge + gradient title used across pages.
export default function SectionHeading({ badge, badgeIcon = 'lucide:sparkles', title, highlight, subtitle, className = '' }) {
  return (
    <div className={`text-center mb-16 ${className}`}>
      {badge && (
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-pale border border-emerald-primary/20 mb-4">
          <iconify-icon icon={badgeIcon} class="text-emerald-dark" />
          <span className="text-sm font-medium text-emerald-dark font-poppins">{badge}</span>
        </div>
      )}
      <h2 className="text-3xl md:text-5xl font-bold text-charcoal tracking-tight font-poppins">
        {title}
        {highlight && (
          <>
            <br />
            <span className="bg-gradient-to-r from-emerald-dark to-emerald-primary bg-clip-text text-transparent">{highlight}</span>
          </>
        )}
      </h2>
      {subtitle && <p className="mt-4 text-slate-body max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  )
}
