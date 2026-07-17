import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { interviewApi } from '../api'
import { useToast } from '../context/ToastContext'
import { Link } from 'react-router-dom'

/**
 * Shared interview runner used by Mock / HR / Technical pages.
 * `type` is the URL prefix: 'mock-interview' | 'hr-interview' | 'technical-interview'
 * `allowRole` shows the role selector (mock + technical only).
 */
export default function InterviewRunner({ type, badge, title, highlight, icon, subtitle, allowRole = true }) {
  const [role, setRole] = useState('Software Engineer')
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const toast = useToast()

  const ROLES = ['Software Engineer', 'Data Analyst', 'Full Stack Developer', 'default']

  const start = () => {
    setLoading(true)
    setResult(null)
    setStep(0)
    setAnswers({})
    interviewApi.start(type, allowRole ? role : undefined)
      .then((res) => {
        setQuestions(res.data.questions)
        toast('Interview started! Answer honestly for the best feedback.')
      })
      .catch(() => toast('Failed to load questions.', 'error'))
      .finally(() => setLoading(false))
  }

  const next = () => {
    if (step < questions.length - 1) setStep(step + 1)
    else submit()
  }

  const submit = () => {
    setLoading(true)
    const payload = questions.map((q, i) => ({ question: q, answer: answers[i] || '', keywords: [] }))
    interviewApi.submit(type, role, payload)
      .then((res) => {
        setResult(res.data)
        toast('Interview complete! See your feedback below.')
      })
      .catch(() => toast('Failed to submit answers.', 'error'))
      .finally(() => setLoading(false))
  }

  const currentAnswer = answers[step] || ''

  // Auto-scroll answer into view on step change.
  useEffect(() => {
    if (questions.length) window.scrollTo({ top: 400, behavior: 'smooth' })
  }, [step])

  return (
    <>
      <PageHeader badge={badge} title={title} highlight={highlight} icon={icon} subtitle={subtitle} />

      <section className="py-16 md:py-24 pb-32">
        <div className="max-w-3xl mx-auto px-6">
          {/* RESULT VIEW */}
          {result ? (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 border border-border shadow-sm text-center">
                <div className="inline-flex w-24 h-24 rounded-full items-center justify-center mb-4" style={{ background: `conic-gradient(#7DBDA0 ${result.result.score * 3.6}deg, #E2DED6 0deg)` }}>
                  <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">
                    <span className="text-2xl font-bold text-charcoal font-poppins">{Math.round(result.result.score)}</span>
                  </div>
                </div>
                <h2 className="text-xl font-bold text-charcoal font-poppins mb-2">Interview Complete!</h2>
                <p className="text-sm text-slate-body max-w-md mx-auto">{result.result.feedback}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="dash-card rounded-2xl p-6">
                  <div className="text-xs text-slate-light font-poppins uppercase tracking-wider">Confidence</div>
                  <div className="text-3xl font-bold text-charcoal font-poppins mt-1">{Math.round(result.result.confidence)}%</div>
                </div>
                <div className="dash-card rounded-2xl p-6">
                  <div className="text-xs text-slate-light font-poppins uppercase tracking-wider">Communication</div>
                  <div className="text-3xl font-bold text-charcoal font-poppins mt-1">{Math.round(result.result.communication)}%</div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
                <h3 className="text-sm font-semibold text-emerald-dark font-poppins uppercase tracking-wider mb-3">Strengths</h3>
                <ul className="space-y-2 mb-6">
                  {result.strengths.map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-body"><iconify-icon icon="lucide:check-circle-2" class="text-emerald-dark text-sm" /> {s}</li>
                  ))}
                </ul>
                <h3 className="text-sm font-semibold text-gold font-poppins uppercase tracking-wider mb-3">Improvements</h3>
                <ul className="space-y-2">
                  {result.improvements.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-body"><iconify-icon icon="lucide:lightbulb" class="text-gold text-sm mt-0.5 flex-shrink-0" /> {s}</li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3">
                <button onClick={start} className="btn-gradient flex-1 py-3 rounded-xl text-white font-semibold text-sm btn-font flex items-center justify-center gap-2"><iconify-icon icon="lucide:rotate-ccw" /> Try Again</button>
                <Link to="/dashboard" className="btn-outline flex-1 py-3 rounded-xl font-semibold text-sm btn-font flex items-center justify-center gap-2"><iconify-icon icon="lucide:layout-dashboard" /> Dashboard</Link>
              </div>
            </div>
          ) : questions.length === 0 ? (
            /* START VIEW */
            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
              {allowRole && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-charcoal mb-2 font-poppins">Choose a role</label>
                  <div className="grid grid-cols-2 gap-2">
                    {ROLES.map((r) => (
                      <button key={r} onClick={() => setRole(r)} className={`px-4 py-3 rounded-xl text-sm font-medium transition-all border-2 ${role === r ? 'border-emerald-primary bg-emerald-pale text-emerald-dark' : 'border-border text-slate-body hover:border-emerald-primary/50'}`}>
                        {r === 'default' ? 'General' : r}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <button onClick={start} disabled={loading} className="btn-gradient w-full py-4 rounded-xl text-white font-semibold text-sm btn-font disabled:opacity-60 flex items-center justify-center gap-2">
                {loading ? <iconify-icon icon="lucide:loader-2" class="animate-spin" /> : <iconify-icon icon="lucide:rocket" />}
                {loading ? 'Loading...' : 'Start Interview'}
              </button>
              <div className="mt-6 p-4 rounded-xl bg-ivory-100 text-sm text-slate-body">
                <iconify-icon icon="lucide:info" class="text-emerald-dark inline mr-1" /> You'll get {allowRole ? 5 : 6} questions. Answer in detail — our AI scores on content, structure, and confidence.
              </div>
            </div>
          ) : (
            /* QUESTION VIEW */
            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-bold text-emerald-dark uppercase tracking-wider font-poppins">Question {step + 1} of {questions.length}</span>
                <div className="w-32 h-1.5 rounded-full bg-border">
                  <div className="h-full rounded-full bg-gradient-to-r from-emerald-primary to-emerald-dark transition-all" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-charcoal font-poppins mb-4">{questions[step]}</h3>
              <textarea
                rows="6"
                value={currentAnswer}
                onChange={(e) => setAnswers({ ...answers, [step]: e.target.value })}
                placeholder="Type your answer here... be detailed and structured (try the STAR method for behavioral questions)."
                className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all resize-none"
              />
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs text-slate-light">{currentAnswer.split(/\s+/).filter(Boolean).length} words</span>
                <button onClick={next} disabled={loading} className="btn-gradient px-8 py-3 rounded-xl text-white font-semibold text-sm btn-font disabled:opacity-60 flex items-center gap-2">
                  {loading && <iconify-icon icon="lucide:loader-2" class="animate-spin" />}
                  {step < questions.length - 1 ? 'Next Question' : 'Submit Interview'}
                  <iconify-icon icon={step < questions.length - 1 ? 'lucide:arrow-right' : 'lucide:check'} />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
