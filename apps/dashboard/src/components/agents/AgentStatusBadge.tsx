import type { AgentStatus } from '../../types'
import { cn } from '../../lib/utils'

const config: Record<AgentStatus, { label: string; dot: string; bg: string; text: string }> = {
  idle:      { label: 'Idle',      dot: 'bg-slate-400',  bg: 'bg-slate-100',  text: 'text-slate-600' },
  active:    { label: 'Active',    dot: 'bg-green-500',  bg: 'bg-green-50',   text: 'text-green-700' },
  error:     { label: 'Error',     dot: 'bg-red-500',    bg: 'bg-red-50',     text: 'text-red-700'   },
  completed: { label: 'Completed', dot: 'bg-blue-500',   bg: 'bg-blue-50',    text: 'text-blue-700'  },
  paused:    { label: 'Paused',    dot: 'bg-amber-400',  bg: 'bg-amber-50',   text: 'text-amber-700' },
}

export function AgentStatusBadge({ status }: { status: AgentStatus }) {
  const { label, dot, bg, text } = config[status]
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium', bg, text)}>
      <span
        className={cn(
          'w-1.5 h-1.5 rounded-full flex-shrink-0',
          dot,
          status === 'active' && 'animate-pulse',
        )}
      />
      {label}
    </span>
  )
}
