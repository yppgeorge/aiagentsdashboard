import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useAgents } from '../hooks/useAgents'
import { useAgentMessages } from '../hooks/useAgentMessages'
import { useToolCalls } from '../hooks/useToolCalls'
import { useSessions } from '../hooks/useSessions'
import { useAuth } from '../hooks/useAuth'
import { AgentStatusBadge } from '../components/agents/AgentStatusBadge'
import { MessageFeed } from '../components/messages/MessageFeed'
import { WorkTracker } from '../components/work/WorkTracker'
import { TokenUsageChart } from '../components/work/TokenUsageChart'
import { ErrorBoundary } from '../components/shared/ErrorBoundary'
import { formatTokens } from '../lib/utils'

export function AgentDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data: agents } = useAgents(user!.id)
  const agent = agents.find((a) => a.id === id)

  const { data: messages, loading: msgLoading } = useAgentMessages(id!)
  const { data: toolCalls, loading: tcLoading } = useToolCalls(id!)
  const { data: sessions } = useSessions(id!)

  const totalIn = sessions.reduce((s, x) => s + x.input_tokens_total, 0)
  const totalOut = sessions.reduce((s, x) => s + x.output_tokens_total, 0)

  if (!agent) {
    return (
      <div className="flex items-center justify-center h-48 text-sm text-muted-foreground">
        Agent not found
      </div>
    )
  }

  return (
    <div className="space-y-4 h-full flex flex-col">
      <button
        onClick={() => navigate('/dashboard')}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
      >
        <ArrowLeft className="w-4 h-4" /> Back to dashboard
      </button>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">{agent.name}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{agent.model} · {agent.provider}</p>
        </div>
        <AgentStatusBadge status={agent.status} />
      </div>

      {agent.current_task && (
        <div className="bg-muted rounded-md px-3 py-2 text-sm text-foreground">
          <span className="text-xs text-muted-foreground font-medium mr-2">Current task:</span>
          {agent.current_task}
        </div>
      )}

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card border border-border rounded-lg p-3">
          <p className="text-xs text-muted-foreground">Sessions</p>
          <p className="text-xl font-bold text-foreground">{sessions.length}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-3">
          <p className="text-xs text-muted-foreground">Input tokens</p>
          <p className="text-xl font-bold text-foreground">{formatTokens(totalIn)}</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-3">
          <p className="text-xs text-muted-foreground">Output tokens</p>
          <p className="text-xl font-bold text-foreground">{formatTokens(totalOut)}</p>
        </div>
      </div>

      {sessions.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-2">Token usage over sessions</p>
          <TokenUsageChart sessions={sessions} />
        </div>
      )}

      <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
        <div className="bg-card border border-border rounded-lg flex flex-col min-h-0">
          <p className="text-xs font-medium text-foreground px-4 pt-3 pb-2 border-b border-border flex-shrink-0">
            Messages <span className="text-muted-foreground font-normal">({messages.length})</span>
          </p>
          <ErrorBoundary>
            <MessageFeed messages={messages} loading={msgLoading} />
          </ErrorBoundary>
        </div>

        <div className="bg-card border border-border rounded-lg flex flex-col min-h-0">
          <p className="text-xs font-medium text-foreground px-4 pt-3 pb-2 border-b border-border flex-shrink-0">
            Tool calls <span className="text-muted-foreground font-normal">({toolCalls.length})</span>
          </p>
          <ErrorBoundary>
            <WorkTracker toolCalls={toolCalls} loading={tcLoading} />
          </ErrorBoundary>
        </div>
      </div>
    </div>
  )
}
