import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { contactApi } from '../api'
import { useToast } from '../context/ToastContext'

export default function Contact() {
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const toast = useToast()

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setLoading(true)
    contactApi.submit(form)
      .then(() => {
        toast("Message sent successfully! We'll get back to you soon.")
        setForm({ first_name: '', last_name: '', email: '', subject: '', message: '' })
      })
      .catch(() => toast('Failed to send message. Please try again.', 'error'))
      .finally(() => setLoading(false))
  }

  return (
    <>
      <PageHeader badge="Get In Touch" title="Have Questions?" highlight="We're Here to Help" icon="lucide:mail" subtitle="Whether you have a question about features, pricing, or anything else, our team is ready to answer all your questions." />

      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div>
            <div className="space-y-5">
              {[
                { icon: 'lucide:mail', label: 'Email', value: 'hello@intervia.ai' },
                { icon: 'lucide:phone', label: 'Phone', value: '+1 (555) 123-4567' },
                { icon: 'lucide:map-pin', label: 'Location', value: 'San Francisco, CA 94105' },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-pale flex items-center justify-center flex-shrink-0">
                    <iconify-icon icon={c.icon} class="text-xl text-emerald-dark" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-light font-poppins">{c.label}</div>
                    <div className="text-sm font-medium text-charcoal font-poppins">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={submit} className="bg-white rounded-2xl p-8 border border-border shadow-sm shadow-emerald-primary/5 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5 font-poppins">First Name</label>
                <input type="text" required value={form.first_name} onChange={set('first_name')} placeholder="John" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5 font-poppins">Last Name</label>
                <input type="text" required value={form.last_name} onChange={set('last_name')} placeholder="Doe" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5 font-poppins">Email</label>
              <input type="email" required value={form.email} onChange={set('email')} placeholder="john@example.com" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5 font-poppins">Subject</label>
              <input type="text" required value={form.subject} onChange={set('subject')} placeholder="How can we help?" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5 font-poppins">Message</label>
              <textarea rows="4" required value={form.message} onChange={set('message')} placeholder="Tell us more..." className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all resize-none" />
            </div>
            <button type="submit" disabled={loading} className="btn-gradient w-full py-3.5 rounded-xl text-white font-semibold text-sm btn-font disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? <iconify-icon icon="lucide:loader-2" class="animate-spin" /> : <iconify-icon icon="lucide:send" />}
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
