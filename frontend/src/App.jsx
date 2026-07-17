import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import About from './pages/About'
import Features from './pages/Features'
import SkillsEducation from './pages/SkillsEducation'
import MockInterview from './pages/MockInterview'
import AptitudeTest from './pages/AptitudeTest'
import SkillAssessment from './pages/SkillAssessment'
import HRInterview from './pages/HRInterview'
import TechnicalInterview from './pages/TechnicalInterview'
import ResumeAnalysis from './pages/ResumeAnalysis'
import Dashboard from './pages/Dashboard'
import CareerRecommendations from './pages/CareerRecommendations'
import FAQs from './pages/FAQs'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/resume-analysis" element={<ResumeAnalysis />} />

        {/* Authenticated pages */}
        <Route path="/skills" element={<ProtectedRoute><SkillsEducation /></ProtectedRoute>} />
        <Route path="/mock-interview" element={<ProtectedRoute><MockInterview /></ProtectedRoute>} />
        <Route path="/aptitude" element={<ProtectedRoute><AptitudeTest /></ProtectedRoute>} />
        <Route path="/skill-assessment" element={<ProtectedRoute><SkillAssessment /></ProtectedRoute>} />
        <Route path="/hr-interview" element={<ProtectedRoute><HRInterview /></ProtectedRoute>} />
        <Route path="/technical-interview" element={<ProtectedRoute><TechnicalInterview /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/career" element={<ProtectedRoute><CareerRecommendations /></ProtectedRoute>} />

        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
