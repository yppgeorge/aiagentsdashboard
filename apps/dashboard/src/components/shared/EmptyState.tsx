import { Bot } from 'lucide-react'

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-64 gap-4 text-center">
      <Bot className="w-12 h-12 text-muted-foreground/40" />
      <div>
        <p className="text-sm font-medium text-foreground">No agents yet</p>
        <p className="text-xs text-muted-foreground mt-1">
          Instrument your first agent with the SDK:
        </p>
      </div>
      <pre className="text-xs bg-muted rounded-md px-4 py-3 text-left max-w-sm overflow-x-auto border border-border">
{`import { AgentTracker } from '@aiagents/sdk'

const tracker = new AgentTracker({
  supabaseUrl: process.env.SUPABASE_URL,
  supabaseKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  userId: '<your-user-id>',
  agentName: 'MyAgent',
})

const response = await tracker.trackMessage({
  model: 'claude-sonnet-4-6',
  messages: [{ role: 'user', content: 'Hello' }],
  max_tokens: 1024,
})`}
      </pre>
    </div>
  )
}
