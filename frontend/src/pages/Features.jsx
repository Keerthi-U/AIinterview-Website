import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { useReveal } from '../hooks/useReveal'

const TOOLS = [
  { to: '/mock-interview', icon: 'lucide:mic', color: 'text-emerald-dark', bg: 'bg-emerald-pale', title: 'AI Mock Interview', desc: 'Practice role-specific interviews with instant AI scoring and feedback.' },
  { to: '/aptitude', icon: 'lucide:brain', color: 'text-gold', bg: 'bg-gold-pale', title: 'Aptitude Test', desc: 'Timed quantitative, logical, and verbal questions to sharpen your reasoning.' },
  { to: '/skill-assessment', icon: 'lucide:target', color: 'text-cyan-600', bg: 'bg-cyan-50', title: 'Skill Assessment', desc: 'Evaluate your technical skills with adaptive topic-based MCQs.' },
  { to: '/hr-interview', icon: 'lucide:message-square-text', color: 'text-purple-600', bg: 'bg-purple-50', title: 'HR Interview', desc: 'Master behavioral and HR rounds with realistic simulations.' },
  { to: '/technical-interview', icon: 'lucide:code-2', color: 'text-green-600', bg: 'bg-green-50', title: 'Technical Interview', desc: 'Role-specific technical questions with detailed answer analysis.' },
  { to: '/resume-analysis', icon: 'lucide:file-scan', color: 'text-blue-600', bg: 'bg-blue-50', title: 'Resume Analysis', desc: 'Upload your resume and get AI feedback on structure, keywords, and impact.' },
  { to: '/career', icon: 'lucide:compass', color: 'text-indigo-600', bg: 'bg-indigo-50', title: 'Career Recommendations', desc: 'Discover careers matched to your skills with job-readiness scores.' },
  { to: '/dashboard', icon: 'lucide:layout-dashboard', color: 'text-red-500', bg: 'bg-red-50', title: 'Dashboard', desc: 'Track all your scores, progress, and improvements in one place.' },
]

function ToolCard({ to, icon, color, bg, title, desc }) {
  const [ref, visible] = useReveal()
  return (
    <Link ref={ref} to={to} className={`feature-card rounded-2xl p-6 block reveal ${visible ? 'active' : ''}`}>
      <div className={`feature-icon w-14 h-14 rounded-xl ${bg} flex items-center justify-center mb-5 transition-all duration-300`}>
        <iconify-icon icon={icon} class={`text-2xl ${color}`} />
      </div>
      <h3 className="text-lg font-semibold text-charcoal mb-2 font-poppins">{title}</h3>
      <p className="text-sm text-slate-body leading-relaxed mb-4">{desc}</p>
      <span className={`text-sm font-medium ${color} flex items-center gap-1 font-poppins`}>
        Open <iconify-icon icon="lucide:arrow-right" class="text-sm" />
      </span>
    </Link>
  )
}

export default function Features() {
  return (
    <>
      <PageHeader badge="Features" title="Your Complete" highlight="Interview Toolkit" icon="lucide:sparkles" subtitle="Every tool you need to prepare, practice, and land your dream job — all powered by AI." />
      <section className="py-16 md:py-24 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOOLS.map((t) => (
              <ToolCard key={t.to} {...t} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
