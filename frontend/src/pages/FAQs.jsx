import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { faqApi } from '../api'
import { useToast } from '../context/ToastContext'

const FALLBACK_FAQS = [
  { question: 'How does the AI mock interview work?', answer: 'Our AI generates role-specific questions based on your profile and target company. You answer via text, and the AI analyzes your response, providing feedback on content, confidence, and communication.' },
  { question: 'Is my data secure and private?', answer: 'Absolutely. Passwords are hashed with industry standards and your interview results and personal data are never shared with third parties.' },
  { question: 'Can I practice for specific companies?', answer: 'Yes! Our question bank is tailored to roles like Software Engineer, Data Analyst, and Full Stack Developer, with more being added regularly.' },
  { question: 'What makes the career recommendations accurate?', answer: 'Our system analyzes your saved skills and matches them against real career requirements, computing a job-readiness percentage for each role.' },
  { question: 'Is there a free plan available?', answer: 'Yes! The entire platform is free to use — create an account, upload your skills, take interviews and assessments, and get career recommendations at no cost.' },
]

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className="bg-ivory-100 rounded-2xl border border-border overflow-hidden">
      <button onClick={onToggle} className="w-full flex items-center justify-between p-5 text-left">
        <span className="text-sm font-semibold text-charcoal font-poppins pr-4">{item.question}</span>
        <iconify-icon icon="lucide:chevron-down" class={`text-emerald-dark text-lg flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-400 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <p className="text-sm text-slate-body leading-relaxed px-5 pb-5">{item.answer}</p>
      </div>
    </div>
  )
}

export default function FAQs() {
  const [faqs, setFaqs] = useState(FALLBACK_FAQS)
  const [open, setOpen] = useState(0)
  const toast = useToast()

  useEffect(() => {
    faqApi.list()
      .then((res) => { if (res.data.faqs?.length) setFaqs(res.data.faqs) })
      .catch(() => { /* fall back to static FAQs */ })
  }, [])

  return (
    <>
      <PageHeader badge="FAQ" title="Frequently Asked" highlight="Questions" icon="lucide:help-circle" />
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 space-y-4">
          {faqs.map((item, i) => (
            <FAQItem key={i} item={item} isOpen={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
          <div className="text-center mt-12 bg-emerald-pale rounded-2xl p-8 border border-emerald-primary/20">
            <h3 className="text-lg font-semibold text-charcoal font-poppins mb-2">Still have questions?</h3>
            <p className="text-sm text-slate-body mb-4">Our team is here to help you with anything you need.</p>
            <a href="/contact" className="btn-gradient px-6 py-3 rounded-xl text-white font-semibold text-sm inline-flex items-center gap-2 btn-font">
              <iconify-icon icon="lucide:mail" /> Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
