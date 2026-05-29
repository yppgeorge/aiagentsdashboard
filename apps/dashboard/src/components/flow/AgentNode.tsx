import { Handle, Position } from '@xyflow/react'
import { useNavigate } from 'react-router-dom'
import type { Agent } from '../../types'
import { AgentStatusBadge } from '../agents/AgentStatusBadge'

const statusRing: Record<Agent['status'], string> = {
  idle:      'ring-slate-300',
  active:    'ring-green-400',
  error:     'ring-red-400',
  completed: 'ring-blue-400',
  paused:    'ring-amber-300',
}

export function AgentNode({ data }: { data: { agent: Agent } }) {
  const navigate = useNavigate()
  const { agent } = data

  return (
    <div
      onDoubleClick={() => navigate(`/agent/${agent.id}`)}
      className={`bg-card border border-border rounded-lg px-3 py-2.5 w-44 shadow-sm ring-2 ${statusRing[agent.status]} cursor-pointer hover:shadow-md transition-shadow`}
    >
      <Handle type="target" position={Position.Left} className="!bg-primary !w-2 !h-2" />

      <p className="text-xs font-semibold text-foreground truncate">{agent.name}</p>
      <p className="text-[10px] text-muted-foreground truncate mb-1.5">{agent.model}</p>
      <AgentStatusBadge status={agent.status} />

      <Handle type="source" position={Position.Right} className="!bg-primary !w-2 !h-2" />
    </div>
  )
}
