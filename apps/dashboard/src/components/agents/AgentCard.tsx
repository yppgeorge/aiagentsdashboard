import { useNavigate } from 'react-router-dom'
import { formatDistance } from 'date-fns'
import { Cpu, MessageCircle, Clock } from 'lucide-react'
import type { Agent } from '../../types'
import { AgentStatusBadge } from './AgentStatusBadge'
import { formatTokens } from '../../lib/utils'

export function AgentCard({ agent }: { agent: Agent }) {
  const navigate = useNavigate()
  const lastSeen = agent.last_seen_at
    ? formatDistance(new Date(agent.last_seen_at), new Date(), { addSuffix: true })
    : 'never'

  return (
    <button
      onClick={() => navigate(`/agent/${agent.id}`)}
      className="text-left w-full bg-card border border-border rounded-lg p-4 hover:border-primary/50 hover:shadow-sm transition-all"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm text-foreground truncate">{agent.name}</p>
          <p className="text-xs text-muted-foreground mt-0.5 truncate">{agent.model}</p>
        </div>
        <AgentStatusBadge status={agent.status} />
      </div>

      {agent.current_task && (
        <p className="text-xs text-muted-foreground bg-muted rounded px-2 py-1 mb-3 truncate">
          {agent.current_task}
        </p>
      )}

      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Cpu className="w-3 h-3" />
          {agent.provider}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {lastSeen}
        </span>
      </div>
    </button>
  )
}
