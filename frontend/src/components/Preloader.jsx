import { useEffect, useState } from 'react'

// Full-screen preloader shown briefly on first load (matches name.html).
export default function Preloader() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 800)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className={`preloader fixed inset-0 z-[9999] bg-ivory-100 flex items-center justify-center transition-opacity duration-700 ${hidden ? 'opacity-0 invisible pointer-events-none' : ''}`}>
      <div className="relative w-[60px] h-[60px] rounded-full border-3 border-transparent border-t-emerald-primary border-r-gold animate-spin">
        <div className="absolute inset-1.5 rounded-full border-3 border-transparent border-t-emerald-dark border-l-emerald-light" style={{ animation: 'spin 1.2s linear infinite reverse' }} />
      </div>
    </div>
  )
}
