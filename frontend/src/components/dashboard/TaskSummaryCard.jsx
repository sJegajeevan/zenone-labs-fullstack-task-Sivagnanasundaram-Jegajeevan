import { CheckCircle2, CircleDashed, ListChecks, Timer } from 'lucide-react'

const icons = {
  total: ListChecks,
  todo: CircleDashed,
  inProgress: Timer,
  completed: CheckCircle2,
}

export default function TaskSummaryCard({ label, value, variant }) {
  const Icon = icons[variant]

  return (
    <article className={`task-summary-card summary-${variant}`}>
      <div className="task-summary-copy">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <span className="task-summary-icon" aria-hidden="true">
        <Icon />
      </span>
    </article>
  )
}
