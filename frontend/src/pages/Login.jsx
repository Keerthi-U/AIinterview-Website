import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/dashboard'

  const submit = (e) => {
    e.preventDefault()
    setLoading(true)
    login(email, password)
      .then((user) => {
        toast(`Welcome back, ${user.name}!`)
        navigate(from)
      })
      .catch((err) => {
        toast(err.response?.data?.error || 'Invalid email or password.', 'error')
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
          <h1 className="text-2xl font-bold text-charcoal font-poppins">Welcome Back</h1>
          <p className="text-sm text-slate-body mt-1">Sign in to continue your journey</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5 font-poppins">Email Address</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5 font-poppins">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" className="form-input w-full px-4 py-3 rounded-xl bg-ivory-100 border border-border text-charcoal placeholder-slate-light text-sm outline-none transition-all" />
          </div>
          <button type="submit" disabled={loading} className="btn-gradient w-full py-3 rounded-xl text-white font-semibold text-sm btn-font disabled:opacity-60 flex items-center justify-center gap-2">
            {loading && <iconify-icon icon="lucide:loader-2" class="animate-spin" />}
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="text-center text-sm text-slate-body mt-4">
          Don't have an account? <Link to="/register" className="text-emerald-dark hover:text-emerald-primary font-medium font-poppins">Register</Link>
        </p>
        <div className="mt-4 p-3 rounded-xl bg-emerald-pale border border-emerald-primary/20 text-center">
          <p className="text-xs text-slate-body">Demo account:</p>
          <p className="text-xs font-medium text-emerald-dark font-poppins">demo@intervia.ai / password123</p>
        </div>
      </div>
    </section>
  )
}
