import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { useReveal } from '../hooks/useReveal'

const VALUES = [
  { icon: 'lucide:target', title: 'Mission-Driven', desc: 'We exist to democratize interview preparation — making elite coaching accessible to everyone, free of charge.' },
  { icon: 'lucide:eye', title: 'Our Vision', desc: 'A world where every candidate can walk into any interview with confidence and the skills to succeed.' },
  { icon: 'lucide:heart', title: 'Why We Built This', desc: 'We saw talented people fail interviews not from lack of ability, but lack of practice. That needed fixing.' },
]

const STATS = [
  { value: '10K+', label: 'Interviews Completed' },
  { value: '95%', label: 'Success Rate' },
  { value: '500+', label: 'Companies' },
  { value: '50K+', label: 'Active Users' },
]

function StatCard({ value, label }) {
  const [ref, visible] = useReveal()
  return (
    <div ref={ref} className={`dash-card rounded-2xl p-8 text-center reveal ${visible ? 'active' : ''}`}>
      <div className="text-4xl md:text-5xl font-bold text-emerald-dark font-poppins">{value}</div>
      <div className="text-sm text-slate-body mt-2 font-poppins">{label}</div>
    </div>
  )
}

export default function About() {
  const [ref, visible] = useReveal()
  return (
    <>
      <PageHeader badge="About Us" title="About" highlight="INTERVIA AI" icon="lucide:info" subtitle="We're on a mission to help you practice, improve, and get hired — using the power of AI." />

      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div ref={ref} className={`bg-white rounded-2xl p-8 md:p-12 border border-border shadow-sm reveal ${visible ? 'active' : ''}`}>
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal font-poppins mb-4">Our Story</h2>
            <p className="text-slate-body leading-relaxed mb-4">
              INTERVIA AI was born from a simple observation: the best candidates often don't get the job simply because they haven't had enough realistic practice. Traditional interview prep is expensive, inconsistent, and hard to access.
            </p>
            <p className="text-slate-body leading-relaxed mb-4">
              We built a platform where anyone — regardless of background or budget — can practice AI-driven mock interviews, get instant feedback on their resume, assess their skills, and discover career paths matched to their strengths.
            </p>
            <p className="text-slate-body leading-relaxed">
              From fresh graduates to seasoned professionals switching careers, INTERVIA AI adapts to your goals and grows with you. Practice. Improve. Get Hired.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {VALUES.map((v) => (
              <ValueCard key={v.title} {...v} />
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {STATS.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/features" className="btn-gradient px-8 py-4 rounded-xl text-white font-semibold text-sm inline-flex items-center gap-2 btn-font">
              <iconify-icon icon="lucide:arrow-right" /> Explore Features
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function ValueCard({ icon, title, desc }) {
  const [ref, visible] = useReveal()
  return (
    <div ref={ref} className={`feature-card rounded-2xl p-6 reveal ${visible ? 'active' : ''}`}>
      <div className="feature-icon w-14 h-14 rounded-xl bg-emerald-pale flex items-center justify-center mb-5 transition-all duration-300">
        <iconify-icon icon={icon} class="text-2xl text-emerald-dark" />
      </div>
      <h3 className="text-lg font-semibold text-charcoal mb-2 font-poppins">{title}</h3>
      <p className="text-sm text-slate-body leading-relaxed">{desc}</p>
    </div>
  )
}
