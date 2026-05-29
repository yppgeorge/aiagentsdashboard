import type { ToolCall } from '../../types'
import { ToolCallItem } from './ToolCallItem'
import { PageLoader } from '../shared/LoadingSpinner'

interface Props {
  toolCalls: ToolCall[]
  loading: boolean
}

export function WorkTracker({ toolCalls, loading }: Props) {
  if (loading) return <PageLoader />

  if (toolCalls.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-sm text-muted-foreground">
        No tool calls yet
      </div>
    )
  }

  return (
    <div className="overflow-y-auto flex-1">
      {toolCalls.map((tc) => (
        <ToolCallItem key={tc.id} toolCall={tc} />
      ))}
    </div>
  )
}
