import { Badge } from './Badge'

const PRIORITIES = {
  low: { label: 'Baixa', tone: 'neutral' },
  medium: { label: 'Média', tone: 'secondary' },
  high: { label: 'Alta', tone: 'primary' },
  urgent: { label: 'Urgente', tone: 'danger' },
}

function PriorityBadge({ priority = 'medium' }) {
  const { label, tone } = PRIORITIES[priority] ?? PRIORITIES.medium

  return <Badge tone={tone}>{label}</Badge>
}

export { PriorityBadge }