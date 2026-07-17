import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { dashboardApi } from '../api'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

function StatCard({ icon, label, value, suffix = '', color = 'emerald' }) {
  const colors = {
    emerald: 'bg-emerald-pale text-emerald-dark',
    gold: 'bg-gold-pale text-gold',
    blue: 'bg-blue-50 text-blue-600',
    purple: 'bg-purple-50 text-purple-600',
  }
  return (
    <div className="dash-card rounded-2xl p-6">
      <div className={`w-11 h-11 rounded-xl ${colors[color]} flex items-center justify-center mb-4`}>
        <iconify-icon icon={icon} class="text-xl" />
      </div>
      <div className="text-3xl font-bold text-charcoal font-poppins">{value}{suffix}</div>
      <div className="text-xs text-slate-light font-poppins uppercase tracking-wider mt-1">{label}</div>
    </div>
  )
}

function MiniBar({ value }) {
  const pct = Math.max(0, Math.min(100, value))
  const color = pct >= 75 ? '#16a34a' : pct >= 50 ? '#d97706' : '#dc2626'
  return (
    <div className="w-full h-1.5 rounded-full bg-border">
      <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
    </div>
  )
}

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const toast = useToast()

  useEffect(() => {
    dashboardApi.get()
      .then((res) => setData(res.data))
      .catch(() => toast('Failed to load dashboard.', 'error'))
      .finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (loading) {
    return (
      <>
        <PageHeader badge="Dashboard" title="Your" highlight="Dashboard" icon="lucide:layout-dashboard" />
        <section className="py-16 md:py-24 pb-32">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <iconify-icon icon="lucide:loader-2" class="text-3xl text-emerald-dark animate-spin" />
            <p className="text-sm text-slate-body mt-4">Loading your data...</p>
          </div>
        </section>
      </>
    )
  }

  if (!data) return null
  const maxWeekly = Math.max(100, ...data.weekly.map((w) => w.score))

  return (
    <>
      <PageHeader badge="Dashboard" title={`Welcome back,`} highlight={user?.name?.split(' ')[0] || 'User'} icon="lucide:layout-dashboard" subtitle="Track your progress across interviews, assessments, and aptitude — all your results in one place." />

      <section className="py-16 md:py-24 pb-32">
        <div className="max-w-6xl mx-auto px-6 space-y-6">
          {/* TOP STATS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard icon="lucide:mic" label="Interviews Completed" value={data.interviews_completed} color="emerald" />
            <StatCard icon="lucide:target" label="Avg Interview Score" value={Math.round(data.average_score)} suffix="%" color="gold" />
            <StatCard icon="lucide:brain" label="Aptitude Score" value={Math.round(data.aptitude_score)} suffix="%" color="blue" />
            <StatCard icon="lucide:cpu" label="Skills Tracked" value={data.skills_count} color="purple" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* WEEKLY PERFORMANCE CHART */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-border shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-charcoal font-poppins">Recent Performance</h2>
                <span className="text-xs text-slate-light font-poppins">Last {data.weekly.length} interview{data.weekly.length === 1 ? '' : 's'}</span>
              </div>
              {data.weekly.length === 0 ? (
                <div className="py-12 text-center">
                  <iconify-icon icon="lucide:bar-chart-3" class="text-3xl text-slate-light mx-auto mb-3 block" />
                  <p className="text-sm text-slate-body">No interviews yet.</p>
                  <Link to="/mock-interview" className="inline-flex items-center gap-1 text-sm font-medium text-emerald-dark mt-3"><iconify-icon icon="lucide:rocket" /> Take your first interview</Link>
                </div>
              ) : (
                <div className="flex items-end justify-between gap-3 h-48">
                  {data.weekly.map((w, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs font-semibold text-charcoal font-poppins">{Math.round(w.score)}</span>
                      <div className="w-full bg-border rounded-t-lg overflow-hidden flex items-end" style={{ height: '100%' }}>
                        <div
                          className="w-full bg-gradient-to-t from-emerald-dark to-emerald-primary rounded-t-lg transition-all"
                          style={{ height: `${(w.score / maxWeekly) * 100}%`, minHeight: '4px' }}
                          title={`${w.type} · ${w.score}%`}
                        />
                      </div>
                      <span className="text-[10px] text-slate-light capitalize font-poppins">{w.type}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* CAREER MATCH */}
            <div className="bg-gradient-to-br from-emerald-dark to-emerald-primary rounded-2xl p-8 text-white shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <iconify-icon icon="lucide:trending-up" class="text-xl" />
                <h2 className="text-lg font-bold font-poppins">Top Career Match</h2>
              </div>
              <div className="my-6">
                <div className="text-4xl font-bold font-poppins">{data.career_match.percent}%</div>
                <div className="text-sm text-white/80 mt-1">job-readiness</div>
              </div>
              <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 mb-6">
                <div className="text-xs text-white/70 uppercase tracking-wider font-poppins">Best fit</div>
                <div className="text-base font-semibold font-poppins mt-1">{data.career_match.title}</div>
              </div>
              <Link to="/career" className="block w-full bg-white text-emerald-dark py-3 rounded-xl font-semibold text-sm btn-font text-center hover:bg-white/90 transition-all">View All Careers</Link>
            </div>
          </div>

          {/* SCORE BREAKDOWN */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
              <h2 className="text-lg font-bold text-charcoal font-poppins mb-6">Skill Breakdown</h2>
              <div className="space-y-5">
                {[
                  { label: 'Confidence', value: data.confidence_score },
                  { label: 'Communication', value: data.communication_score },
                  { label: 'Technical (assessments)', value: data.technical_score },
                  { label: 'Aptitude', value: data.aptitude_score },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm text-slate-body">{s.label}</span>
                      <span className="text-sm font-semibold text-charcoal font-poppins">{Math.round(s.value)}%</span>
                    </div>
                    <MiniBar value={s.value} />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
              <h2 className="text-lg font-bold text-charcoal font-poppins mb-6">Strengths & Focus Areas</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs font-semibold text-emerald-dark font-poppins uppercase tracking-wider mb-3">Strengths</h3>
                  <ul className="space-y-2">
                    {data.strengths.map((s, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-body"><iconify-icon icon="lucide:check-circle-2" class="text-emerald-dark text-sm flex-shrink-0" /> {s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-gold font-poppins uppercase tracking-wider mb-3">Focus Areas</h3>
                  <ul className="space-y-2">
                    {data.weaknesses.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-body"><iconify-icon icon="lucide:lightbulb" class="text-gold text-sm mt-0.5 flex-shrink-0" /> {s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* RECENT ACTIVITY */}
          <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
            <h2 className="text-lg font-bold text-charcoal font-poppins mb-6">Recent Interviews</h2>
            {data.recent_interviews.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-slate-body">No interviews yet. <Link to="/mock-interview" className="text-emerald-dark font-medium">Start one →</Link></p>
              </div>
            ) : (
              <div className="space-y-2">
                {data.recent_interviews.map((iv) => (
                  <div key={iv.id} className="flex items-center justify-between bg-ivory-100 rounded-xl p-4 border border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-emerald-pale flex items-center justify-center"><iconify-icon icon="lucide:mic" class="text-emerald-dark text-sm" /></div>
                      <div>
                        <div className="text-sm font-medium text-charcoal font-poppins capitalize">{iv.interview_type} Interview{iv.role && iv.role !== 'default' ? ` · ${iv.role}` : ''}</div>
                        <div className="text-xs text-slate-light">{new Date(iv.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-charcoal font-poppins">{Math.round(iv.score)}%</div>
                      <div className="text-xs text-slate-light">score</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
