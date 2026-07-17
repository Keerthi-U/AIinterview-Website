import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { assessmentApi } from '../api'
import { useToast } from '../context/ToastContext'

const TOPICS = [
  { id: 'Python', icon: 'lucide:file-code-2', color: 'text-blue-600', bg: 'bg-blue-50', desc: 'Functions, types, syntax' },
  { id: 'JavaScript', icon: 'lucide:braces', color: 'text-yellow-600', bg: 'bg-yellow-50', desc: 'Scope, types, ES6+' },
  { id: 'SQL', icon: 'lucide:database', color: 'text-emerald-dark', bg: 'bg-emerald-pale', desc: 'Queries, joins, keys' },
  { id: 'React', icon: 'lucide:atom', color: 'text-cyan-600', bg: 'bg-cyan-50', desc: 'Hooks, JSX, props' },
  { id: 'General', icon: 'lucide:lightbulb', color: 'text-gold', bg: 'bg-gold-pale', desc: 'CS fundamentals' },
]

export default function SkillAssessment() {
  const [topic, setTopic] = useState(null)
  const [questions, setQuestions] = useState([])
  const [choices, setChoices] = useState({}) // index -> chosen option index
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [note, setNote] = useState('')
  const toast = useToast()

  const start = (t) => {
    setLoading(true)
    setResult(null)
    setNote('')
    setTopic(t)
    setChoices({})
    setStep(0)
    assessmentApi.start(t)
      .then((res) => {
        setQuestions(res.data.questions)
        toast(`${t} assessment started! 5 questions ahead.`)
      })
      .catch(() => toast('Failed to load questions.', 'error'))
      .finally(() => setLoading(false))
  }

  const submit = () => {
    setLoading(true)
    const responses = questions.map((q, i) => ({ chosen: choices[i] ?? -1, correct: q.correct }))
    assessmentApi.submit(topic, responses)
      .then((res) => {
        setResult(res.data.result)
        setNote(res.data.note)
        toast('Assessment complete!')
      })
      .catch(() => toast('Failed to submit assessment.', 'error'))
      .finally(() => setLoading(false))
  }

  const choose = (qi, oi) => setChoices({ ...choices, [qi]: oi })
  const answeredCount = Object.values(choices).filter((v) => v >= 0).length

  useEffect(() => {
    if (questions.length) window.scrollTo({ top: 400, behavior: 'smooth' })
  }, [step, questions.length])

  return (
    <>
      <PageHeader badge="Skill Assessment" title="Skill" highlight="Assessment" icon="lucide:target" subtitle="Evaluate your technical skills with topic-specific MCQs. Pick a topic to get started." />

      <section className="py-16 md:py-24 pb-32">
        <div className="max-w-3xl mx-auto px-6">
          {result ? (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 border border-border shadow-sm text-center">
                <div className="inline-flex w-24 h-24 rounded-full items-center justify-center mb-4" style={{ background: `conic-gradient(#7DBDA0 ${result.score * 3.6}deg, #E2DED6 0deg)` }}>
                  <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">
                    <span className="text-2xl font-bold text-charcoal font-poppins">{Math.round(result.score)}%</span>
                  </div>
                </div>
                <h2 className="text-xl font-bold text-charcoal font-poppins mb-2">{topic} Assessment Complete!</h2>
                <p className="text-sm text-slate-body">You scored <span className="font-semibold text-emerald-dark">{result.correct}</span> / <span className="font-semibold">{result.total}</span>.</p>
                {note && <p className="text-sm text-slate-body mt-3 max-w-md mx-auto"><iconify-icon icon="lucide:info" class="text-emerald-dark inline mr-1" />{note}</p>}
              </div>
              <div className="flex gap-3">
                <button onClick={() => start(topic)} className="btn-gradient flex-1 py-3 rounded-xl text-white font-semibold text-sm btn-font flex items-center justify-center gap-2"><iconify-icon icon="lucide:rotate-ccw" /> Retry {topic}</button>
                <button onClick={() => { setQuestions([]); setResult(null); setTopic(null) }} className="btn-outline flex-1 py-3 rounded-xl font-semibold text-sm btn-font flex items-center justify-center gap-2"><iconify-icon icon="lucide:layout-grid" /> Other Topics</button>
                <Link to="/dashboard" className="btn-outline flex-1 py-3 rounded-xl font-semibold text-sm btn-font flex items-center justify-center gap-2"><iconify-icon icon="lucide:layout-dashboard" /> Dashboard</Link>
              </div>
            </div>
          ) : questions.length === 0 ? (
            /* TOPIC PICKER */
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TOPICS.map((t) => (
                  <button key={t.id} onClick={() => start(t.id)} disabled={loading && topic === t.id} className="bg-white rounded-2xl p-6 border border-border shadow-sm text-left hover:border-emerald-primary/50 transition-all group disabled:opacity-60">
                    <div className={`w-12 h-12 rounded-xl ${t.bg} flex items-center justify-center mb-4`}><iconify-icon icon={t.icon} class={`text-xl ${t.color}`} /></div>
                    <h3 className="text-base font-semibold text-charcoal font-poppins mb-1">{t.id}</h3>
                    <p className="text-xs text-slate-body">{t.desc}</p>
                    <div className="mt-4 text-xs font-medium text-emerald-dark flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {loading && topic === t.id ? <><iconify-icon icon="lucide:loader-2" class="animate-spin" /> Loading...</> : <><iconify-icon icon="lucide:play" /> Start assessment</>}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* QUESTION VIEW */
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-white rounded-2xl p-4 border border-border shadow-sm">
                <span className="text-xs font-bold text-emerald-dark uppercase tracking-wider font-poppins">{topic} · Question {step + 1} of {questions.length}</span>
                <span className="text-xs text-slate-light">{answeredCount} answered</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-border">
                <div className="h-full rounded-full bg-gradient-to-r from-emerald-primary to-emerald-dark transition-all" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
              </div>

              <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
                <h3 className="text-lg font-semibold text-charcoal font-poppins mb-5">{questions[step].q}</h3>
                <div className="space-y-2.5">
                  {questions[step].options.map((opt, oi) => (
                    <button key={oi} onClick={() => choose(step, oi)} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all border-2 flex items-center gap-3 ${choices[step] === oi ? 'border-emerald-primary bg-emerald-pale text-emerald-dark' : 'border-border text-slate-body hover:border-emerald-primary/50'}`}>
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${choices[step] === oi ? 'bg-emerald-primary text-white' : 'bg-border'}`}>{String.fromCharCode(65 + oi)}</span>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                {step > 0 ? (
                  <button onClick={() => setStep(step - 1)} className="btn-outline px-5 py-3 rounded-xl font-semibold text-sm btn-font flex items-center gap-2"><iconify-icon icon="lucide:arrow-left" /> Back</button>
                ) : <span />}
                {step < questions.length - 1 ? (
                  <button onClick={() => setStep(step + 1)} className="btn-gradient px-8 py-3 rounded-xl text-white font-semibold text-sm btn-font flex items-center gap-2">Next <iconify-icon icon="lucide:arrow-right" /></button>
                ) : (
                  <button onClick={submit} disabled={loading} className="btn-gradient px-8 py-3 rounded-xl text-white font-semibold text-sm btn-font disabled:opacity-60 flex items-center gap-2">{loading && <iconify-icon icon="lucide:loader-2" class="animate-spin" />}Submit Assessment<iconify-icon icon="lucide:check" /></button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
