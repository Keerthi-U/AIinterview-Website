import InterviewRunner from '../components/InterviewRunner'

// HR interview = behavioral questions, no role selector (single bank).
export default function HRInterview() {
  return (
    <InterviewRunner
      type="hr-interview"
      badge="HR Interview"
      title="HR Interview" highlight="Practice"
      icon="lucide:message-square-text"
      subtitle="Master behavioral questions with a realistic HR interview simulation. Use the STAR method for the best results."
      allowRole={false}
    />
  )
}
