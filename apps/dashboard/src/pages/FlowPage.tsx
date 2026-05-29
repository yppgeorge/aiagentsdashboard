import { useAuth } from '../hooks/useAuth'
import { useAgents } from '../hooks/useAgents'
import { useAgentLinks } from '../hooks/useAgentLinks'
import { AgentFlowGraph } from '../components/flow/AgentFlowGraph'
import { PageLoader } from '../components/shared/LoadingSpinner'

export function FlowPage() {
  const { user } = useAuth()
  const { data: agents, loading: agentsLoading } = useAgents(user!.id)
  const { data: links, loading: linksLoading } = useAgentLinks(user!.id)

  if (agentsLoading || linksLoading) return <PageLoader />

  return (
    <div className="space-y-4 h-full flex flex-col">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Flow Graph</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Agent relationships and message flows · double-click a node to view details
        </p>
      </div>
      <div className="flex-1 bg-card border border-border rounded-lg overflow-hidden" style={{ minHeight: 500 }}>
        <AgentFlowGraph agents={agents} links={links} />
      </div>
    </div>
  )
}
