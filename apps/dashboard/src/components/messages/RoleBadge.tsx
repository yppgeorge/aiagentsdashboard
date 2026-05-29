import type { Message } from '../../types'
import { cn } from '../../lib/utils'

const config: Record<Message['role'], { label: string; className: string }> = {
  user:      { label: 'User',      className: 'bg-blue-100 text-blue-700' },
  assistant: { label: 'Assistant', className: 'bg-green-100 text-green-700' },
  tool:      { label: 'Tool',      className: 'bg-orange-100 text-orange-700' },
  system:    { label: 'System',    className: 'bg-slate-100 text-slate-600' },
}

export function RoleBadge({ role }: { role: Message['role'] }) {
  const { label, className } = config[role]
  return (
    <span className={cn('inline-flex text-[10px] font-medium px-1.5 py-0.5 rounded uppercase tracking-wide', className)}>
      {label}
    </span>
  )
}
