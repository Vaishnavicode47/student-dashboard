import Badge from '../ui/Badge'

const MAP = {
  Active: 'success',
  Inactive: 'neutral',
  Probation: 'warning',
}

export default function StatusBadge({ status }) {
  return <Badge variant={MAP[status] ?? 'neutral'} dot>{status}</Badge>
}
