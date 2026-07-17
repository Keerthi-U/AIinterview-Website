import InterviewRunner from '../components/InterviewRunner'

// Mock interview = role-based general/behavioral + technical blend, role selectable.
export default function MockInterview() {
  return (
    <InterviewRunner
      type="mock-interview"
      badge="Mock Interview"
      title="AI Mock" highlight="Interview"
      icon="lucide:mic"
      subtitle="Practice a realistic, role-specific interview. Answer in detail and get instant AI feedback on content, confidence, and communication."
      allowRole
    />
  )
}
