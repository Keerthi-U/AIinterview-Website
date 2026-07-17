import InterviewRunner from '../components/InterviewRunner'

// Technical interview = role-specific technical/conceptual questions, role selectable.
export default function TechnicalInterview() {
  return (
    <InterviewRunner
      type="technical-interview"
      badge="Technical Interview"
      title="Technical" highlight="Interview"
      icon="lucide:code-2"
      subtitle="Tackle role-specific technical questions and get instant scoring on depth, clarity, and accuracy."
      allowRole
    />
  )
}
