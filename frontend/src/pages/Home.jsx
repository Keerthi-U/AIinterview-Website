import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'

const FEATURES = [
  { icon: 'lucide:mic', color: 'text-emerald-dark', bg: 'bg-emerald-pale', title: 'AI Mock Interviews', desc: 'Practice with AI-generated questions tailored to your target role and company.' },
  { icon: 'lucide:file-scan', color: 'text-blue-600', bg: 'bg-blue-50', title: 'Resume Analysis', desc: 'Get AI-powered feedback on your resume to maximize your chances of getting shortlisted.' },
  { icon: 'lucide:target', color: 'text-cyan-600', bg: 'bg-cyan-50', title: 'Skill Assessment', desc: 'Evaluate your technical and soft skills with adaptive assessments.' },
  { icon: 'lucide:brain', color: 'text-purple-600', bg: 'bg-purple-50', title: 'Aptitude Test', desc: 'Sharpen your quantitative, logical, and verbal aptitude with timed tests.' },
  { icon: 'lucide:message-square-text', color: 'text-gold', bg: 'bg-gold-pale', title: 'HR Interview', desc: 'Master behavioral questions with realistic HR interview simulations.' },
  { icon: 'lucide:code-2', color: 'text-green-600', bg: 'bg-green-50', title: 'Technical Interview', desc: 'Tackle role-specific technical questions and get instant scoring.' },
]

const STEPS = [
  { step: 'Step 1', title: 'Register & Create Profile', desc: 'Sign up and build your professional profile with your details and career goals.' },
  { step: 'Step 2', title: 'Upload Skills & Education', desc: 'Add your educational background, technical skills, and experience details.' },
  { step: 'Step 3', title: 'AI Generates Interview Questions', desc: 'Our AI creates role-specific questions based on your profile and target companies.' },
  { step: 'Step 4', title: 'Attend AI Mock Interview', desc: 'Practice in a realistic AI interview environment and answer via text.' },
  { step: 'Step 5', title: 'Receive Instant Feedback', desc: 'Get detailed AI analysis of your answers, confidence, and areas to improve.' },
  { step: 'Step 6', title: 'Get Career Recommendations', desc: 'Discover ideal career paths and companies matching your skill profile.' },
]

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://i.pinimg.com/736x/27/3d/f8/273df854b83571c606c40b653da3ea4d.jpg"
          alt="Background"
          className="w-full h-full object-cover"
          style={{ filter: 'blur(18px) brightness(0.55)', transform: 'scale(1.08)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-dark/50 via-emerald-primary/40 to-emerald-dark/70" />
      </div>
      <div className="absolute top-1/4 left-[10%] animate-float opacity-20 hidden md:block"><iconify-icon icon="lucide:brain" class="text-white text-5xl" /></div>
      <div className="absolute top-1/3 right-[12%] animate-float-slow opacity-15 hidden md:block" style={{ animationDelay: '1s' }}><iconify-icon icon="lucide:cpu" class="text-gold-light text-4xl" /></div>
      <div className="absolute bottom-1/3 left-[15%] animate-float opacity-15 hidden md:block" style={{ animationDelay: '2s' }}><iconify-icon icon="lucide:sparkles" class="text-white text-3xl" /></div>
      <div className="absolute bottom-1/4 right-[8%] animate-float-slow opacity-20 hidden md:block" style={{ animationDelay: '3s' }}><iconify-icon icon="lucide:bot" class="text-gold-light text-4xl" /></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 mb-8 animate-fade-in">
          <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-sm font-medium text-white/95 font-poppins">AI-Powered Platform — 10,000+ Interviews Completed</span>
        </div>
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight font-poppins animate-slide-up">
          INTERVIA <span className="bg-gradient-to-r from-white via-gold-light to-gold bg-clip-text text-transparent">AI</span>
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-gold-light font-semibold font-poppins tracking-wide animate-slide-up" style={{ animationDelay: '0.15s' }}>Practice. Improve. Get Hired.</p>
        <p className="mt-5 text-base md:text-lg text-white/80 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.3s' }}>
          Practice AI mock interviews, receive instant feedback, analyze your confidence, and discover the best career opportunities based on your skills.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 animate-slide-up" style={{ animationDelay: '0.45s' }}>
          <Link to="/register" className="btn-gold px-8 py-4 rounded-xl text-white font-semibold text-sm flex items-center gap-2 animate-pulse-glow btn-font">
            <iconify-icon icon="lucide:rocket" /> Get Started
          </Link>
          <Link to="/features" className="px-8 py-4 rounded-xl font-semibold text-sm flex items-center gap-2 border-2 border-white/35 text-white hover:bg-white/15 transition-all btn-font backdrop-blur-sm">
            <iconify-icon icon="lucide:compass" /> Explore Features
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto mt-16 animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <div className="text-center"><div className="text-2xl md:text-3xl font-bold text-white font-poppins">10K+</div><div className="text-xs text-white/60 mt-1 font-poppins">Interviews</div></div>
          <div className="text-center border-x border-white/20"><div className="text-2xl md:text-3xl font-bold text-white font-poppins">95%</div><div className="text-xs text-white/60 mt-1 font-poppins">Success Rate</div></div>
          <div className="text-center"><div className="text-2xl md:text-3xl font-bold text-white font-poppins">500+</div><div className="text-xs text-white/60 mt-1 font-poppins">Companies</div></div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '1s' }}>
        <span className="text-xs text-white/50 uppercase tracking-widest font-poppins">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5"><div className="w-1.5 h-3 rounded-full bg-gold animate-bounce" /></div>
      </div>
    </section>
  )
}

function FeaturesOverview() {
  const [ref, visible] = useReveal()
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="section-glow absolute inset-0 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div ref={ref} className={`text-center mb-16 reveal ${visible ? 'active' : ''}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-pale border border-emerald-primary/20 mb-4">
            <iconify-icon icon="lucide:sparkles" class="text-emerald-dark" /><span className="text-sm font-medium text-emerald-dark font-poppins">Powerful Features</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-charcoal tracking-tight font-poppins">Everything You Need to<br /><span className="bg-gradient-to-r from-emerald-dark to-emerald-primary bg-clip-text text-transparent">Ace Your Interview</span></h2>
          <p className="mt-4 text-slate-body max-w-2xl mx-auto">Our AI-powered tools analyze every aspect of your interview performance and guide you toward career success.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <Link key={f.title} to="/features" className="feature-card rounded-2xl p-6 block">
              <div className={`feature-icon w-14 h-14 rounded-xl ${f.bg} flex items-center justify-center mb-5 transition-all duration-300`}>
                <iconify-icon icon={f.icon} class={`text-2xl ${f.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-charcoal mb-2 font-poppins">{f.title}</h3>
              <p className="text-sm text-slate-body leading-relaxed">{f.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineItem({ step, title, desc, index }) {
  const [ref, visible] = useReveal()
  const left = index % 2 === 0
  return (
    <div ref={ref} className={`relative flex items-start gap-6 md:gap-0 mb-16 ${left ? 'reveal-left' : 'reveal-right'} ${visible ? 'active' : ''}`}>
      {left ? (
        <>
          <div className="md:w-1/2 md:pr-12 md:text-right">
            <div className="bg-ivory-100 rounded-2xl p-6 inline-block border border-border shadow-sm">
              <span className="text-xs font-bold text-emerald-dark uppercase tracking-wider font-poppins">{step}</span>
              <h3 className="text-lg font-semibold text-charcoal mb-1 mt-2 font-poppins">{title}</h3>
              <p className="text-sm text-slate-body">{desc}</p>
            </div>
          </div>
          <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full timeline-dot -translate-x-1/2 mt-8 z-10" />
          <div className="md:w-1/2 md:pl-12 hidden md:block" />
        </>
      ) : (
        <>
          <div className="md:w-1/2 md:pr-12 hidden md:block" />
          <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full timeline-dot -translate-x-1/2 mt-8 z-10" />
          <div className="md:w-1/2 md:pl-12 pl-10">
            <div className="bg-ivory-100 rounded-2xl p-6 inline-block border border-border shadow-sm">
              <span className="text-xs font-bold text-emerald-dark uppercase tracking-wider font-poppins">{step}</span>
              <h3 className="text-lg font-semibold text-charcoal mb-1 mt-2 font-poppins">{title}</h3>
              <p className="text-sm text-slate-body">{desc}</p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function ProcessSteps() {
  const [ref, visible] = useReveal()
  return (
    <section className="relative py-24 md:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div ref={ref} className={`text-center mb-20 reveal ${visible ? 'active' : ''}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-pale border border-emerald-primary/20 mb-4">
            <iconify-icon icon="lucide:route" class="text-emerald-dark" /><span className="text-sm font-medium text-emerald-dark font-poppins">How It Works</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-charcoal tracking-tight font-poppins">Your Journey to<br /><span className="bg-gradient-to-r from-emerald-dark to-emerald-primary bg-clip-text text-transparent">Interview Success</span></h2>
          <p className="mt-4 text-slate-body max-w-2xl mx-auto">Follow these simple steps and transform your interview preparation with AI.</p>
        </div>
        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 timeline-line md:-translate-x-px" />
          {STEPS.map((s, i) => (
            <TimelineItem key={s.step} step={s.step} title={s.title} desc={s.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  const [ref, visible] = useReveal()
  return (
    <section className="relative py-24 md:py-32 hero-gradient overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-[10%] animate-float opacity-10 hidden md:block"><iconify-icon icon="lucide:brain" class="text-white text-4xl" /></div>
        <div className="absolute bottom-10 right-[10%] animate-float-slow opacity-10 hidden md:block"><iconify-icon icon="lucide:sparkles" class="text-gold-light text-4xl" /></div>
      </div>
      <div ref={ref} className={`max-w-4xl mx-auto px-6 text-center relative z-10 reveal ${visible ? 'active' : ''}`}>
        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight font-poppins mb-6">Ready to Ace Your<br />Next Interview?</h2>
        <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">Join thousands of professionals who have transformed their interview skills with AI-powered preparation.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/register" className="btn-gold px-10 py-4 rounded-xl font-semibold text-sm btn-font flex items-center gap-2"><iconify-icon icon="lucide:rocket" /> Start Free Today</Link>
          <Link to="/features" className="px-10 py-4 rounded-xl font-semibold text-sm border-2 border-white/30 text-white hover:bg-white/15 transition-all btn-font flex items-center gap-2 backdrop-blur-sm"><iconify-icon icon="lucide:play-circle" /> Watch Demo</Link>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturesOverview />
      <ProcessSteps />
      <CTA />
    </>
  )
}
