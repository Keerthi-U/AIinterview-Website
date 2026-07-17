import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    if (password.length < 6) {
      toast('Password must be at least 6 characters.', 'error')
      return
    }
    setLoading(true)
    register(name, email, password)
      .then((user) => {
        toast(`Welcome, ${user.name}! Account created successfully.`)
        navigate('/skills')
      })
      .catch((err) => {
        toast(err.response?.data?.error || 'Registration failed.', 'error')
      })
      .finally(() => setLoading(false))
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-32 pb-16">
      <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl shadow-emerald-primary/10 border border-border">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-primary to-emerald-dark flex items-center justify-center shadow-lg">
              <iconify-icon icon="lucide:brain-circuit" class="text-white text-2xl" />
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-charcoal font-poppins">Create Account</h1>
          <p className="text-sm text-slate-body mt-1">Join INTERVIA AI today</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5 font-poppins">Full Name</label>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5 font-poppins">Email Address</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5 font-poppins">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 6 characters" minLength="6" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
          </div>
          <button type="submit" disabled={loading} className="btn-gradient w-full py-3 rounded-xl text-white font-semibold text-sm btn-font disabled:opacity-60 flex items-center justify-center gap-2">
            {loading && <iconify-icon icon="lucide:loader-2" class="animate-spin" />}
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>
        <p className="text-center text-sm text-slate-body mt-4">
          Already have an account? <Link to="/login" className="text-emerald-dark hover:text-emerald-primary font-medium font-poppins">Sign In</Link>
        </p>
      </div>
    </section>
  )
}
