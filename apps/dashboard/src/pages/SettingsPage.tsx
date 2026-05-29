import { useAuth } from '../hooks/useAuth'

export function SettingsPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Account info and SDK setup</p>
      </div>

      <section className="bg-card border border-border rounded-lg p-4 space-y-3">
        <h2 className="text-sm font-medium text-foreground">Account</h2>
        <div className="text-sm text-muted-foreground">
          <span className="text-foreground font-medium">Email:</span> {user?.email}
        </div>
        <div className="text-sm text-muted-foreground">
          <span className="text-foreground font-medium">User ID:</span>{' '}
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">{user?.id}</code>
        </div>
        <p className="text-xs text-muted-foreground">
          Use your User ID when initialising AgentTracker in the SDK.
        </p>
      </section>

      <section className="bg-card border border-border rounded-lg p-4 space-y-3">
        <h2 className="text-sm font-medium text-foreground">SDK Quick Start</h2>
        <pre className="text-xs bg-muted rounded-md px-4 py-3 overflow-x-auto border border-border text-foreground">
{`# Install
npm install @aiagents/sdk @anthropic-ai/sdk

# .env (server-side only)
SUPABASE_URL=https://akhzpasouhuofkuinzer.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>

# Usage
import { AgentTracker } from '@aiagents/sdk'
import Anthropic from '@anthropic-ai/sdk'

const tracker = new AgentTracker({
  supabaseUrl: process.env.SUPABASE_URL,
  supabaseKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  userId: '${user?.id ?? '<your-user-id>'}',
  agentName: 'MyAgent',
  model: 'claude-sonnet-4-6',
})

const response = await tracker.trackMessage({
  model: 'claude-sonnet-4-6',
  messages: [{ role: 'user', content: 'Hello!' }],
  max_tokens: 1024,
}, { taskDescription: 'Greeting task' })

console.log(response.content)`}
        </pre>
      </section>
    </div>
  )
}
