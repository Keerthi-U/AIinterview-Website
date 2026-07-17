import { Link } from 'react-router-dom'
import { useState } from 'react'
import { contactApi } from '../api'
import { useToast } from '../context/ToastContext'

export default function Footer() {
  const toast = useToast()
  const [email, setEmail] = useState('')

  const subscribe = (e) => {
    e.preventDefault()
    if (!email) return
    // Lightweight newsletter capture via contact endpoint.
    contactApi.submit({ email, subject: 'Newsletter', message: 'Subscribe to newsletter' })
      .then(() => {
        toast('Subscribed successfully! Check your inbox.')
        setEmail('')
      })
      .catch(() => toast('Subscription failed. Try again.', 'error'))
  }

  return (
    <footer className="bg-emerald-footer text-white/70 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-primary to-emerald-light flex items-center justify-center">
                <iconify-icon icon="lucide:brain-circuit" class="text-white text-xl" />
              </div>
              <span className="text-lg font-bold text-white font-poppins">INTERVIA <span className="text-gold">AI</span></span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">AI-powered interview preparation and career guidance platform trusted by 10,000+ professionals worldwide.</p>
            <div className="flex items-center gap-3">
              {['lucide:twitter', 'lucide:linkedin', 'lucide:github', 'lucide:youtube'].map((icon) => (
                <a key={icon} href="#" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                  <iconify-icon icon={icon} class="text-sm" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-5 font-poppins uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-sm hover:text-emerald-light transition-colors">Home</Link></li>
              <li><Link to="/features" className="text-sm hover:text-emerald-light transition-colors">Features</Link></li>
              <li><Link to="/mock-interview" className="text-sm hover:text-emerald-light transition-colors">AI Mock Interview</Link></li>
              <li><Link to="/career" className="text-sm hover:text-emerald-light transition-colors">Career Guidance</Link></li>
              <li><Link to="/dashboard" className="text-sm hover:text-emerald-light transition-colors">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-5 font-poppins uppercase tracking-wider">Resources</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-sm hover:text-emerald-light transition-colors">About</Link></li>
              <li><Link to="/faqs" className="text-sm hover:text-emerald-light transition-colors">FAQ</Link></li>
              <li><Link to="/skills" className="text-sm hover:text-emerald-light transition-colors">Skills & Education</Link></li>
              <li><Link to="/resume-analysis" className="text-sm hover:text-emerald-light transition-colors">Resume Analysis</Link></li>
              <li><Link to="/contact" className="text-sm hover:text-emerald-light transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-5 font-poppins uppercase tracking-wider">Newsletter</h4>
            <p className="text-sm mb-4">Get interview tips and career advice delivered to your inbox.</p>
            <form onSubmit={subscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm outline-none focus:border-emerald-primary/50 transition-colors"
              />
              <button type="submit" className="px-4 py-2.5 rounded-xl bg-emerald-primary hover:bg-emerald-light text-white text-sm font-semibold transition-colors btn-font">
                <iconify-icon icon="lucide:send" class="text-sm" />
              </button>
            </form>
            <div className="mt-6 space-y-2">
              <a href="#" className="text-xs hover:text-emerald-light transition-colors block">Privacy Policy</a>
              <a href="#" className="text-xs hover:text-emerald-light transition-colors block">Terms of Service</a>
              <a href="#" className="text-xs hover:text-emerald-light transition-colors block">Cookie Policy</a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">&copy; {new Date().getFullYear()} INTERVIA AI. All rights reserved.</p>
          <p className="text-xs text-white/40">Made with <iconify-icon icon="lucide:heart" class="text-gold text-xs inline" /> for interview success</p>
        </div>
      </div>
    </footer>
  )
}
