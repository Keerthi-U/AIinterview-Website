import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/features', label: 'Features' },
  { to: '/skills', label: 'Skills' },
  { to: '/career', label: 'Career' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    setMobileOpen(false)
    navigate('/')
  }

  const linkClass = ({ isActive }) =>
    `px-4 py-2 text-sm font-medium rounded-lg transition-all font-poppins ${
      isActive
        ? 'text-emerald-dark bg-emerald-pale'
        : 'text-slate-body hover:text-emerald-dark hover:bg-emerald-pale'
    }`

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 py-4 ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-primary to-emerald-dark flex items-center justify-center shadow-lg shadow-emerald-primary/25 group-hover:shadow-emerald-primary/40 transition-shadow">
              <iconify-icon icon="lucide:brain-circuit" class="text-white text-xl" />
            </div>
            <span className="text-lg font-bold text-charcoal hidden sm:block font-poppins">
              INTERVIA <span className="text-emerald-dark">AI</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === '/'}>
                {l.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop auth */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen((o) => !o)}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-primary to-emerald-dark flex items-center justify-center text-white font-semibold text-sm hover:ring-2 hover:ring-emerald-primary/30 transition-all"
                >
                  {user.name.charAt(0).toUpperCase()}
                </button>
                {menuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl py-2 shadow-xl shadow-black/10 border border-border">
                    <Link to="/skills" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-body hover:text-emerald-dark hover:bg-emerald-pale transition-all">
                      <iconify-icon icon="lucide:user" class="text-lg text-emerald-dark" /> My Profile
                    </Link>
                    <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-body hover:text-emerald-dark hover:bg-emerald-pale transition-all">
                      <iconify-icon icon="lucide:layout-dashboard" class="text-lg text-emerald-dark" /> Dashboard
                    </Link>
                    <div className="border-t border-border my-1" />
                    <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:text-red-600 hover:bg-red-50 transition-all w-full text-left">
                      <iconify-icon icon="lucide:log-out" class="text-lg" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="px-5 py-2.5 rounded-xl text-sm font-semibold text-emerald-dark border-2 border-emerald-dark hover:bg-emerald-dark hover:text-white transition-all btn-font">
                  Login
                </Link>
                <Link to="/register" className="btn-gradient px-5 py-2.5 rounded-xl text-sm font-semibold text-white btn-font">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden w-10 h-10 rounded-lg bg-white border border-border flex items-center justify-center text-charcoal shadow-sm"
          >
            <iconify-icon icon="lucide:menu" class="text-xl" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[150] bg-ivory-100/98 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col h-full p-6">
            <div className="flex items-center justify-between mb-10">
              <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-primary to-emerald-dark flex items-center justify-center">
                  <iconify-icon icon="lucide:brain-circuit" class="text-white text-xl" />
                </div>
                <span className="text-lg font-bold text-charcoal font-poppins">INTERVIA <span className="text-emerald-dark">AI</span></span>
              </Link>
              <button onClick={() => setMobileOpen(false)} className="w-10 h-10 rounded-lg bg-white border border-border flex items-center justify-center text-charcoal">
                <iconify-icon icon="lucide:x" class="text-xl" />
              </button>
            </div>
            <div className="flex flex-col gap-2 flex-1">
              {NAV_LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 text-base font-medium rounded-xl transition-all font-poppins ${
                      isActive ? 'text-emerald-dark bg-emerald-pale' : 'text-slate-body hover:text-emerald-dark hover:bg-emerald-pale'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
            <div className="flex flex-col gap-3 mt-auto">
              {user ? (
                <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-red-500 hover:text-red-600 rounded-xl hover:bg-red-50 transition-all w-full text-left">
                  <iconify-icon icon="lucide:log-out" /> Logout
                </button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="px-5 py-3 rounded-xl text-sm font-semibold text-emerald-dark border-2 border-emerald-dark text-center btn-font">
                    Login
                  </Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-gradient px-5 py-3 rounded-xl text-sm font-semibold text-white text-center btn-font">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
