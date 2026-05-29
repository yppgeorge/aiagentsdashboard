import { useAuth } from '../hooks/useAuth'
import { useAllMessages } from '../hooks/useAgentMessages'
import { MessageFeed } from '../components/messages/MessageFeed'
import { ErrorBoundary } from '../components/shared/ErrorBoundary'

export function MessagesPage() {
  const { user } = useAuth()
  const { data: messages, loading } = useAllMessages(user!.id)

  return (
    <div className="space-y-4 h-full flex flex-col">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Messages</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          All messages across all agents · {messages.length} total
        </p>
      </div>
      <div className="flex-1 bg-card border border-border rounded-lg overflow-hidden flex flex-col">
        <ErrorBoundary>
          <MessageFeed messages={[...messages].reverse()} loading={loading} autoScroll={false} />
        </ErrorBoundary>
      </div>
    </div>
  )
}
