import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { aptitudeApi } from '../api'
import { useToast } from '../context/ToastContext'

const TIME_PER_Q = 30 // seconds per question

export default function AptitudeTest() {
  const [questions, setQuestions] = useState([])
  const [choices, setChoices] = useState({}) // index -> chosen option index
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [timeLeft, setTimeLeft] = useState(0)
  const timer = useRef(null)
  const toast = useToast()

  const start = () => {
    setLoading(true)
    setResult(null)
    setChoices({})
    setStep(0)
    aptitudeApi.start()
      .then((res) => {
        setQuestions(res.data.questions)
        setTimeLeft(res.data.questions.length * TIME_PER_Q)
        toast('Test started! Answer quickly — the clock is ticking.')
      })
      .catch(() => toast('Failed to load questions.', 'error'))
      .finally(() => setLoading(false))
  }

  // Countdown — auto-submits when it hits zero.
  useEffect(() => {
    if (!questions.length || result) return
    timer.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer.current)
          submit(true)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timer.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, result])

  const submit = (auto = false) => {
    if (timer.current) clearInterval(timer.current)
    setLoading(true)
    const responses = questions.map((q, i) => ({
      question: q.q,
      options: q.options,
      answer: choices[i] ?? -1,
      correct: q.correct,
    }))
    aptitudeApi.submit(responses)
      .then((res) => {
        setResult(res.data.result)
        toast(auto ? "Time's up! Test submitted." : 'Test submitted!')
      })
      .catch(() => toast('Failed to submit test.', 'error'))
      .finally(() => setLoading(false))
  }

  const choose = (qi, oi) => setChoices({ ...choices, [qi]: oi })
  const answeredCount = Object.values(choices).filter((v) => v >= 0).length
  const mm = String(Math.floor(timeLeft / 60)).padStart(2, '0')
  const ss = String(timeLeft % 60).padStart(2, '0')

  return (
    <>
      <PageHeader badge="Aptitude Test" title="Aptitude" highlight="Test" icon="lucide:brain" subtitle="Sharpen your quantitative, logical, and verbal aptitude with a timed test. 10 questions, 5 minutes." />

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
                <h2 className="text-xl font-bold text-charcoal font-poppins mb-2">Test Complete!</h2>
                <p className="text-sm text-slate-body">You answered <span className="font-semibold text-emerald-dark">{result.correct}</span> out of <span className="font-semibold">{result.total}</span> correctly.</p>
              </div>
              <div className="flex gap-3">
                <button onClick={start} className="btn-gradient flex-1 py-3 rounded-xl text-white font-semibold text-sm btn-font flex items-center justify-center gap-2"><iconify-icon icon="lucide:rotate-ccw" /> Retake Test</button>
                <Link to="/dashboard" className="btn-outline flex-1 py-3 rounded-xl font-semibold text-sm btn-font flex items-center justify-center gap-2"><iconify-icon icon="lucide:layout-dashboard" /> Dashboard</Link>
              </div>
            </div>
          ) : questions.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-pale flex items-center justify-center mx-auto mb-5"><iconify-icon icon="lucide:timer" class="text-2xl text-emerald-dark" /></div>
              <h2 className="text-xl font-bold text-charcoal font-poppins mb-2">Ready to begin?</h2>
              <p className="text-sm text-slate-body mb-6 max-w-md mx-auto">You'll get 10 mixed questions across quantitative, logical, and verbal categories. You have {TIME_PER_Q}s per question.</p>
              <button onClick={start} disabled={loading} className="btn-gradient w-full py-4 rounded-xl text-white font-semibold text-sm btn-font disabled:opacity-60 flex items-center justify-center gap-2">
                {loading ? <iconify-icon icon="lucide:loader-2" class="animate-spin" /> : <iconify-icon icon="lucide:rocket" />}
                {loading ? 'Loading...' : 'Start Aptitude Test'}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Progress + timer */}
              <div className="flex items-center justify-between bg-white rounded-2xl p-4 border border-border shadow-sm">
                <span className="text-xs font-bold text-emerald-dark uppercase tracking-wider font-poppins">Question {step + 1} of {questions.length}</span>
                <div className="flex items-center gap-2">
                  <iconify-icon icon="lucide:clock" class={timeLeft < 30 ? 'text-red-500 animate-pulse' : 'text-slate-light'} />
                  <span className={`text-sm font-bold font-poppins ${timeLeft < 30 ? 'text-red-500' : 'text-charcoal'}`}>{mm}:{ss}</span>
                </div>
              </div>
              <div className="w-full h-1.5 rounded-full bg-border">
                <div className="h-full rounded-full bg-gradient-to-r from-emerald-primary to-emerald-dark transition-all" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
              </div>

              <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
                <span className="inline-block text-xs font-medium text-gold bg-gold-pale px-2.5 py-1 rounded-full mb-4 capitalize font-poppins">{questions[step].category}</span>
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
                <span className="text-xs text-slate-light">{answeredCount} of {questions.length} answered</span>
                <div className="flex gap-2">
                  {step > 0 && (
                    <button onClick={() => setStep(step - 1)} className="btn-outline px-5 py-3 rounded-xl font-semibold text-sm btn-font flex items-center gap-2"><iconify-icon icon="lucide:arrow-left" /> Back</button>
                  )}
                  {step < questions.length - 1 ? (
                    <button onClick={() => setStep(step + 1)} className="btn-gradient px-8 py-3 rounded-xl text-white font-semibold text-sm btn-font flex items-center gap-2">Next <iconify-icon icon="lucide:arrow-right" /></button>
                  ) : (
                    <button onClick={() => submit()} disabled={loading} className="btn-gradient px-8 py-3 rounded-xl text-white font-semibold text-sm btn-font disabled:opacity-60 flex items-center gap-2">{loading && <iconify-icon icon="lucide:loader-2" class="animate-spin" />}Submit Test<iconify-icon icon="lucide:check" /></button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
