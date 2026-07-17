import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { skillsApi } from '../api'
import { useToast } from '../context/ToastContext'

export default function SkillsEducation() {
  const [skills, setSkills] = useState([])
  const [education, setEducation] = useState([])
  const [skillInput, setSkillInput] = useState('')
  const [proficiency, setProficiency] = useState(50)
  const [eduInput, setEduInput] = useState({ degree: '', institution: '', year: '' })
  const [loading, setLoading] = useState(true)
  const toast = useToast()

  const load = () => {
    Promise.all([skillsApi.list(), skillsApi.listEducation()])
      .then(([s, e]) => {
        setSkills(s.data.skills)
        setEducation(e.data.education)
      })
      .catch(() => toast('Failed to load data.', 'error'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const addSkill = (e) => {
    e.preventDefault()
    if (!skillInput.trim()) return
    skillsApi.add(skillInput.trim(), proficiency)
      .then((res) => {
        setSkills([...skills, res.data.skill])
        setSkillInput('')
        setProficiency(50)
        toast(`${res.data.skill.name} added!`)
      })
      .catch(() => toast('Failed to add skill.', 'error'))
  }

  const removeSkill = (id) => {
    skillsApi.remove(id)
      .then(() => { setSkills(skills.filter((s) => s.id !== id)); toast('Skill removed.', 'info') })
      .catch(() => toast('Failed to remove skill.', 'error'))
  }

  const addEducation = (e) => {
    e.preventDefault()
    if (!eduInput.degree.trim() || !eduInput.institution.trim()) return
    skillsApi.addEducation(eduInput.degree, eduInput.institution, eduInput.year)
      .then((res) => {
        setEducation([...education, res.data.education])
        setEduInput({ degree: '', institution: '', year: '' })
        toast('Education added!')
      })
      .catch(() => toast('Failed to add education.', 'error'))
  }

  const removeEducation = (id) => {
    skillsApi.removeEducation(id)
      .then(() => { setEducation(education.filter((e) => e.id !== id)); toast('Education removed.', 'info') })
      .catch(() => toast('Failed to remove education.', 'error'))
  }

  return (
    <>
      <PageHeader badge="Profile" title="Skills &" highlight="Education" icon="lucide:graduation-cap" subtitle="Add your technical skills and education. These power your career recommendations and dashboard." />

      <section className="py-16 md:py-24 pb-32">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* SKILLS */}
          <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-pale flex items-center justify-center"><iconify-icon icon="lucide:cpu" class="text-xl text-emerald-dark" /></div>
              <h2 className="text-xl font-bold text-charcoal font-poppins">Technical Skills</h2>
            </div>

            <form onSubmit={addSkill} className="space-y-4 mb-6">
              <input type="text" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} placeholder="e.g. Python, React, SQL" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
              <div>
                <label className="block text-xs font-medium text-slate-body mb-1 font-poppins">Proficiency: {proficiency}%</label>
                <input type="range" min="0" max="100" value={proficiency} onChange={(e) => setProficiency(parseInt(e.target.value))} className="w-full accent-emerald-primary" />
              </div>
              <button type="submit" className="btn-gradient w-full py-3 rounded-xl text-white font-semibold text-sm btn-font flex items-center justify-center gap-2">
                <iconify-icon icon="lucide:plus" /> Add Skill
              </button>
            </form>

            <div className="space-y-2">
              {loading && <p className="text-sm text-slate-light text-center py-4">Loading...</p>}
              {!loading && skills.length === 0 && <p className="text-sm text-slate-light text-center py-4">No skills yet. Add your first one!</p>}
              {skills.map((s) => (
                <div key={s.id} className="flex items-center justify-between bg-ivory-100 rounded-xl p-3 border border-border">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-charcoal font-poppins">{s.name}</div>
                    <div className="w-full h-1.5 rounded-full bg-border mt-2">
                      <div className="h-full rounded-full bg-gradient-to-r from-emerald-primary to-emerald-dark" style={{ width: `${s.proficiency}%` }} />
                    </div>
                  </div>
                  <button onClick={() => removeSkill(s.id)} className="ml-3 text-slate-light hover:text-red-500 transition-colors"><iconify-icon icon="lucide:trash-2" /></button>
                </div>
              ))}
            </div>
          </div>

          {/* EDUCATION */}
          <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gold-pale flex items-center justify-center"><iconify-icon icon="lucide:graduation-cap" class="text-xl text-gold" /></div>
              <h2 className="text-xl font-bold text-charcoal font-poppins">Education</h2>
            </div>

            <form onSubmit={addEducation} className="space-y-4 mb-6">
              <input type="text" value={eduInput.degree} onChange={(e) => setEduInput({ ...eduInput, degree: e.target.value })} placeholder="Degree (e.g. B.Tech CS)" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
              <input type="text" value={eduInput.institution} onChange={(e) => setEduInput({ ...eduInput, institution: e.target.value })} placeholder="Institution" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
              <input type="text" value={eduInput.year} onChange={(e) => setEduInput({ ...eduInput, year: e.target.value })} placeholder="Year (e.g. 2024)" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
              <button type="submit" className="btn-gradient w-full py-3 rounded-xl text-white font-semibold text-sm btn-font flex items-center justify-center gap-2">
                <iconify-icon icon="lucide:plus" /> Add Education
              </button>
            </form>

            <div className="space-y-2">
              {!loading && education.length === 0 && <p className="text-sm text-slate-light text-center py-4">No education entries yet.</p>}
              {education.map((e) => (
                <div key={e.id} className="flex items-start justify-between bg-ivory-100 rounded-xl p-3 border border-border">
                  <div>
                    <div className="text-sm font-medium text-charcoal font-poppins">{e.degree}</div>
                    <div className="text-xs text-slate-body mt-0.5">{e.institution}{e.year && ` · ${e.year}`}</div>
                  </div>
                  <button onClick={() => removeEducation(e.id)} className="ml-3 text-slate-light hover:text-red-500 transition-colors"><iconify-icon icon="lucide:trash-2" /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
