import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { careerApi } from '../api'
import { useToast } from '../context/ToastContext'

const COLOR_MAP = {
  emerald: { bg: 'bg-emerald-pale', text: 'text-emerald-dark', ring: 'ring-emerald-primary/20', bar: 'from-emerald-primary to-emerald-dark' },
  gold: { bg: 'bg-gold-pale', text: 'text-gold', ring: 'ring-gold/20', bar: 'from-gold to-gold-light' },
  blue: { bg: 'bg-blue-50', text: 'text-blue-600', ring: 'ring-blue-200', bar: 'from-blue-500 to-blue-600' },
  purple: { bg: 'bg-purple-50', text: 'text-purple-600', ring: 'ring-purple-200', bar: 'from-purple-500 to-purple-600' },
  cyan: { bg: 'bg-cyan-50', text: 'text-cyan-600', ring: 'ring-cyan-200', bar: 'from-cyan-500 to-cyan-600' },
  red: { bg: 'bg-red-50', text: 'text-red-500', ring: 'ring-red-200', bar: 'from-red-500 to-red-600' },
  indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', ring: 'ring-indigo-200', bar: 'from-indigo-500 to-indigo-600' },
  teal: { bg: 'bg-teal-50', text: 'text-teal-600', ring: 'ring-teal-200', bar: 'from-teal-500 to-teal-600' },
}
const c = (name) => COLOR_MAP[name] || COLOR_MAP.emerald

function CareerCard({ rec, rank }) {
  const palette = c(rec.color)
  const [open, setOpen] = useState(false)
  return (
    <div className={`bg-white rounded-2xl p-6 border border-border shadow-sm ring-1 ${palette.ring}`}>
      <div className="flex items-start gap-4">
        <div className={`w-14 h-14 rounded-xl ${palette.bg} flex items-center justify-center flex-shrink-0`}>
          <iconify-icon icon={rec.icon} class={`text-2xl ${palette.text}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-bold text-charcoal font-poppins">{rec.title}</h3>
            {rank === 0 && rec.job_readiness > 0 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-gold-pale text-gold font-medium font-poppins flex items-center gap-1"><iconify-icon icon="lucide:crown" class="text-xs" /> Best Match</span>
            )}
          </div>
          <p className="text-sm text-slate-body mt-1">{rec.description}</p>

          <div className="flex items-center gap-4 mt-3 text-xs">
            <span className="flex items-center gap-1 text-slate-light font-poppins"><iconify-icon icon="lucide:banknote" class={palette.text} /> {rec.salary}</span>
            {rec.matched_skills?.length > 0 && (
              <span className="flex items-center gap-1 text-slate-light font-poppins"><iconify-icon icon="lucide:check-circle-2" class={palette.text} /> {rec.matched_skills.length} skills matched</span>
            )}
          </div>

          {/* Readiness bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-slate-light font-poppins">Job readiness</span>
              <span className={`text-xs font-bold ${palette.text} font-poppins`}>{rec.job_readiness}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-border">
              <div className={`h-full rounded-full bg-gradient-to-r ${palette.bar} transition-all`} style={{ width: `${rec.job_readiness}%` }} />
            </div>
          </div>

          <button onClick={() => setOpen(!open)} className="mt-4 text-xs font-medium text-emerald-dark flex items-center gap-1 hover:gap-2 transition-all">
            {open ? 'Hide roadmap' : 'View roadmap'}
            <iconify-icon icon={open ? 'lucide:chevron-up' : 'lucide:chevron-down'} />
          </button>

          {open && (
            <div className="mt-4 pt-4 border-t border-border">
              {rec.matched_skills?.length > 0 && (
                <div className="mb-4">
                  <div className="text-xs font-semibold text-slate-light font-poppins uppercase tracking-wider mb-2">Your Matched Skills</div>
                  <div className="flex flex-wrap gap-1.5">
                    {rec.matched_skills.map((s) => (
                      <span key={s} className={`text-xs px-2 py-0.5 rounded-full ${palette.bg} ${palette.text} font-medium capitalize font-poppins`}>{s}</span>
                    ))}
                  </div>
                </div>
              )}
              <div className="text-xs font-semibold text-slate-light font-poppins uppercase tracking-wider mb-2">Learning Roadmap</div>
              <ol className="space-y-2">
                {rec.roadmap.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-body">
                    <span className={`w-5 h-5 rounded-full ${palette.bg} ${palette.text} flex items-center justify-center text-[10px] font-bold flex-shrink-0 font-poppins mt-0.5`}>{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function CareerRecommendations() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const toast = useToast()

  useEffect(() => {
    careerApi.recommend()
      .then((res) => setData(res.data))
      .catch(() => toast('Failed to load recommendations.', 'error'))
      .finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <PageHeader badge="Career" title="Career" highlight="Recommendations" icon="lucide:compass" subtitle="AI-matched career paths based on your saved skills — with job-readiness %, salaries, and a learning roadmap for each." />

      <section className="py-16 md:py-24 pb-32">
        <div className="max-w-5xl mx-auto px-6">
          {loading ? (
            <div className="text-center py-16">
              <iconify-icon icon="lucide:loader-2" class="text-3xl text-emerald-dark animate-spin" />
              <p className="text-sm text-slate-body mt-4">Matching your skills to careers...</p>
            </div>
          ) : data ? (
            <>
              {data.skills_used?.length > 0 ? (
                <div className="bg-emerald-pale border border-emerald-primary/20 rounded-2xl p-5 mb-8 flex items-start gap-3">
                  <iconify-icon icon="lucide:sparkles" class="text-emerald-dark text-lg mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-charcoal font-poppins"><span className="font-semibold">Matched using your skills:</span></p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {data.skills_used.map((s) => (
                        <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-white text-emerald-dark font-medium border border-emerald-primary/20 font-poppins">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-gold-pale border border-gold/20 rounded-2xl p-5 mb-8 flex items-start gap-3">
                  <iconify-icon icon="lucide:info" class="text-gold text-lg mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-slate-body">
                    <span className="font-semibold text-charcoal font-poppins">No skills on file yet.</span> Add your technical skills to get personalized readiness scores.{' '}
                    <Link to="/skills" className="text-emerald-dark font-medium underline">Add skills →</Link>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {data.recommendations.map((rec, i) => (
                  <CareerCard key={rec.title} rec={rec} rank={i} />
                ))}
              </div>
            </>
          ) : null}
        </div>
      </section>
    </>
  )
}
