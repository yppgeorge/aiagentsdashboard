import type { Agent } from '../../types'
import { AgentCard } from './AgentCard'
import { EmptyState } from '../shared/EmptyState'
import { PageLoader } from '../shared/LoadingSpinner'

interface Props {
  agents: Agent[]
  loading: boolean
}

export function AgentGrid({ agents, loading }: Props) {
  if (loading) return <PageLoader />
  if (agents.length === 0) return <EmptyState />

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {agents.map((agent) => (
        <AgentCard key={agent.id} agent={agent} />
      ))}
    </div>
  )
}
