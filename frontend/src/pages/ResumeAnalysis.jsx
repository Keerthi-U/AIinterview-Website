import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { resumeApi } from '../api'
import { useToast } from '../context/ToastContext'

const ALL_SECTIONS = ['summary', 'experience', 'education', 'skills', 'projects']

export default function ResumeAnalysis() {
  const [text, setText] = useState('')
  const [role, setRole] = useState('')
  const [file, setFile] = useState(null)
  const [fileName, setFileName] = useState('')
  const [loading, setLoading] = useState(false)
  const [report, setReport] = useState(null)
  const fileInput = useRef(null)
  const toast = useToast()

  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (f) { setFile(f); setFileName(f.name) }
  }

  const analyze = (e) => {
    e.preventDefault()
    if (!text.trim() && !file) {
      toast('Paste your resume text or upload a file.', 'error')
      return
    }
    setLoading(true)
    setReport(null)
    const req = file
      ? resumeApi.analyzeFile(file, role || undefined)
      : resumeApi.analyzeText(text, role || undefined)
    req
      .then((res) => {
        setReport(res.data.report)
        toast('Resume analyzed!')
      })
      .catch((err) => {
        const msg = err.response?.data?.error || 'Failed to analyze resume.'
        toast(msg, 'error')
      })
      .finally(() => setLoading(false))
  }

  const reset = () => {
    setReport(null)
    setText('')
    setFile(null)
    setFileName('')
    setRole('')
    if (fileInput.current) fileInput.current.value = ''
  }

  const scoreColor = report ? (report.score >= 80 ? '#16a34a' : report.score >= 60 ? '#d97706' : '#dc2626') : '#7DBDA0'

  return (
    <>
      <PageHeader badge="Resume Analysis" title="Resume" highlight="Analysis" icon="lucide:file-scan" subtitle="Paste your resume text or upload a .txt/.pdf file. Get instant AI feedback on structure, keywords, and ATS-readiness." />

      <section className="py-16 md:py-24 pb-32">
        <div className="max-w-5xl mx-auto px-6">
          {report ? (
            /* RESULT VIEW */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-white rounded-2xl p-8 border border-border shadow-sm text-center">
                  <div className="inline-flex w-28 h-28 rounded-full items-center justify-center mb-4" style={{ background: `conic-gradient(${scoreColor} ${report.score * 3.6}deg, #E2DED6 0deg)` }}>
                    <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center">
                      <span className="text-3xl font-bold text-charcoal font-poppins">{report.score}</span>
                    </div>
                  </div>
                  <h2 className="text-sm font-bold text-charcoal font-poppins uppercase tracking-wider">Resume Score</h2>
                  <p className="text-xs text-slate-body mt-2">{report.word_count} words</p>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
                  <h3 className="text-xs font-semibold text-emerald-dark font-poppins uppercase tracking-wider mb-3">Sections Found</h3>
                  <div className="flex flex-wrap gap-2">
                    {ALL_SECTIONS.map((s) => {
                      const found = report.sections_found.includes(s)
                      return (
                        <span key={s} className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium font-poppins capitalize ${found ? 'bg-emerald-pale text-emerald-dark' : 'bg-red-50 text-red-500'}`}>
                          <iconify-icon icon={found ? 'lucide:check' : 'lucide:x'} class="text-xs" /> {s}
                        </span>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-pale flex items-center justify-center"><iconify-icon icon="lucide:scan-text" class="text-emerald-dark" /></div>
                    <h2 className="text-lg font-bold text-charcoal font-poppins">Analysis Report</h2>
                  </div>
                  <p className="text-sm text-slate-body mb-6">{report.feedback}</p>

                  {report.tech_keywords?.length > 0 && (
                    <div className="mb-5">
                      <div className="text-xs font-semibold text-slate-light font-poppins uppercase tracking-wider mb-2">Keywords Detected</div>
                      <div className="flex flex-wrap gap-2">
                        {report.tech_keywords.map((k) => (
                          <span key={k} className="text-xs px-2.5 py-1 rounded-full bg-ivory-100 border border-border text-slate-body font-medium capitalize font-poppins">{k}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {report.action_verbs?.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-slate-light font-poppins uppercase tracking-wider mb-2">Strong Action Verbs</div>
                      <div className="flex flex-wrap gap-2">
                        {report.action_verbs.map((v) => (
                          <span key={v} className="text-xs px-2.5 py-1 rounded-full bg-emerald-pale text-emerald-dark font-medium font-poppins capitalize">{v}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
                  <h3 className="text-sm font-semibold text-gold font-poppins uppercase tracking-wider mb-4 flex items-center gap-2"><iconify-icon icon="lucide:lightbulb" /> Suggestions to Improve</h3>
                  <ul className="space-y-3">
                    {report.suggestions.map((s, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-body">
                        <iconify-icon icon="lucide:arrow-right-circle" class="text-gold mt-0.5 flex-shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3">
                  <button onClick={reset} className="btn-gradient flex-1 py-3 rounded-xl text-white font-semibold text-sm btn-font flex items-center justify-center gap-2"><iconify-icon icon="lucide:rotate-ccw" /> Analyze Another</button>
                  {localStorage.getItem('intervia_token') && (
                    <Link to="/dashboard" className="btn-outline flex-1 py-3 rounded-xl font-semibold text-sm btn-font flex items-center justify-center gap-2"><iconify-icon icon="lucide:layout-dashboard" /> Dashboard</Link>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* INPUT VIEW */
            <form onSubmit={analyze} className="bg-white rounded-2xl p-8 border border-border shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2 font-poppins">Resume Text</label>
                  <textarea
                    rows="12"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste your full resume text here..."
                    className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all resize-none"
                  />
                  <div className="text-xs text-slate-light mt-1">{text.trim() ? `${text.trim().split(/\s+/).filter(Boolean).length} words` : 'or upload a file instead →'}</div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2 font-poppins">Upload File</label>
                    <button
                      type="button"
                      onClick={() => fileInput.current?.click()}
                      className="w-full border-2 border-dashed border-border rounded-xl py-10 px-4 text-center hover:border-emerald-primary/50 transition-all bg-ivory-100"
                    >
                      <iconify-icon icon="lucide:upload-cloud" class="text-3xl text-slate-light mx-auto mb-2 block" />
                      {fileName ? (
                        <span className="text-sm font-medium text-emerald-dark font-poppins">{fileName}</span>
                      ) : (
                        <span className="text-sm text-slate-body">Click to upload <span className="text-slate-light">(.txt, .pdf, .md)</span></span>
                      )}
                    </button>
                    <input ref={fileInput} type="file" accept=".txt,.pdf,.md" onChange={onFile} className="hidden" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2 font-poppins">Target Role <span className="text-slate-light font-normal">(optional)</span></label>
                    <input type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Software Engineer" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
                    <div className="text-xs text-slate-light mt-1">Tailors keyword feedback to the role.</div>
                  </div>
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-gradient w-full mt-6 py-4 rounded-xl text-white font-semibold text-sm btn-font disabled:opacity-60 flex items-center justify-center gap-2">
                {loading ? <iconify-icon icon="lucide:loader-2" class="animate-spin" /> : <iconify-icon icon="lucide:sparkles" />}
                {loading ? 'Analyzing...' : 'Analyze Resume'}
              </button>
              <p className="text-xs text-slate-light text-center mt-3"><iconify-icon icon="lucide:shield-check" class="text-emerald-dark inline mr-1" />Your resume text is processed in-memory and never stored.</p>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
