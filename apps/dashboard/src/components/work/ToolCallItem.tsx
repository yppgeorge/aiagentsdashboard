import { useState } from 'react'
import { format } from 'date-fns'
import { ChevronDown, ChevronRight, Wrench, CheckCircle, XCircle, Clock, Loader2 } from 'lucide-react'
import type { ToolCall } from '../../types'
import { formatDuration, cn } from '../../lib/utils'

const statusIcon = {
  pending:   <Clock className="w-3.5 h-3.5 text-slate-400" />,
  running:   <Loader2 className="w-3.5 h-3.5 text-blue-500 animate-spin" />,
  completed: <CheckCircle className="w-3.5 h-3.5 text-green-500" />,
  error:     <XCircle className="w-3.5 h-3.5 text-red-500" />,
}

export function ToolCallItem({ toolCall }: { toolCall: ToolCall }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-border last:border-0 py-2.5 px-4">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-2 text-left"
      >
        <div className="flex items-center gap-2 min-w-0">
          {statusIcon[toolCall.status]}
          <Wrench className="w-3 h-3 text-muted-foreground flex-shrink-0" />
          <span className="text-xs font-mono font-medium text-foreground truncate">
            {toolCall.tool_name}
          </span>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {toolCall.duration_ms != null && (
            <span className="text-[10px] text-muted-foreground">{formatDuration(toolCall.duration_ms)}</span>
          )}
          <span className="text-[10px] text-muted-foreground">
            {format(new Date(toolCall.started_at), 'HH:mm:ss')}
          </span>
          {open ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
        </div>
      </button>

      {open && (
        <div className="mt-2 space-y-2">
          <div>
            <p className="text-[10px] text-muted-foreground uppercase font-medium mb-1">Input</p>
            <pre className="text-[10px] font-mono bg-muted rounded p-2 overflow-x-auto text-foreground">
              {JSON.stringify(toolCall.tool_input, null, 2)}
            </pre>
          </div>
          {toolCall.tool_result != null && (
            <div>
              <p className="text-[10px] text-muted-foreground uppercase font-medium mb-1">Result</p>
              <pre className={cn(
                'text-[10px] font-mono rounded p-2 overflow-x-auto',
                toolCall.status === 'error' ? 'bg-red-50 text-red-700' : 'bg-muted text-foreground',
              )}>
                {JSON.stringify(toolCall.tool_result, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
