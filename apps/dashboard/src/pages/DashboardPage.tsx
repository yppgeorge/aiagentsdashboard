import { useAuth } from '../hooks/useAuth'
import { useAgents } from '../hooks/useAgents'
import { AgentGrid } from '../components/agents/AgentGrid'
import { ErrorBoundary } from '../components/shared/ErrorBoundary'

export function DashboardPage() {
  const { user } = useAuth()
  const { data: agents, loading } = useAgents(user!.id)

  const counts = {
    total: agents.length,
    active: agents.filter((a) => a.status === 'active').length,
    error: agents.filter((a) => a.status === 'error').length,
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Agents</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          {counts.total} total · {counts.active} active · {counts.error} errors
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total Agents', value: counts.total },
          { label: 'Active Now', value: counts.active, highlight: counts.active > 0 },
          { label: 'Errors', value: counts.error, danger: counts.error > 0 },
        ].map(({ label, value, highlight, danger }) => (
          <div key={label} className="bg-card border border-border rounded-lg p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className={`text-2xl font-bold mt-1 ${danger ? 'text-destructive' : highlight ? 'text-green-600' : 'text-foreground'}`}>
              {value}
            </p>
          </div>
        ))}
      </div>

      <ErrorBoundary>
        <AgentGrid agents={agents} loading={loading} />
      </ErrorBoundary>
    </div>
  )
}
