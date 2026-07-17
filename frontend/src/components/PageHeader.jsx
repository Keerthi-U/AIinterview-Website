import { Link } from 'react-router-dom'

// Slim inner-page hero band shown at the top of sub-pages (About, Features, etc.)
export default function PageHeader({ badge, title, highlight, subtitle, icon = 'lucide:sparkles' }) {
  return (
    <section className="relative pt-32 pb-16 overflow-hidden">
      <div className="section-glow absolute inset-0 pointer-events-none" />
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-pale border border-emerald-primary/20 mb-5 animate-fade-in">
          <iconify-icon icon={icon} class="text-emerald-dark" />
          <span className="text-sm font-medium text-emerald-dark font-poppins">{badge}</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-charcoal tracking-tight font-poppins animate-slide-up">
          {title}{' '}
          {highlight && <span className="bg-gradient-to-r from-emerald-dark to-emerald-primary bg-clip-text text-transparent">{highlight}</span>}
        </h1>
        {subtitle && <p className="mt-5 text-lg text-slate-body max-w-2xl mx-auto animate-slide-up">{subtitle}</p>}
        <nav className="mt-6 text-sm text-slate-light font-poppins">
          <Link to="/" className="hover:text-emerald-dark transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-emerald-dark">{title}</span>
        </nav>
      </div>
    </section>
  )
}
