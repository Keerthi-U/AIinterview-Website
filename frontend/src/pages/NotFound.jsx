import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-32 pb-16">
      <div className="text-center">
        <h1 className="text-8xl md:text-9xl font-bold text-emerald-dark font-poppins">404</h1>
        <p className="text-xl text-charcoal font-poppins mt-4 mb-2">Page Not Found</p>
        <p className="text-slate-body mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn-gradient px-8 py-3.5 rounded-xl text-white font-semibold text-sm inline-flex items-center gap-2 btn-font">
          <iconify-icon icon="lucide:home" /> Back to Home
        </Link>
      </div>
    </section>
  )
}
