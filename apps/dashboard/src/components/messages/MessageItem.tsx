import { useState } from 'react'
import { format } from 'date-fns'
import { ChevronDown, ChevronRight } from 'lucide-react'
import type { Message } from '../../types'
import { RoleBadge } from './RoleBadge'
import { formatTokens } from '../../lib/utils'

const MAX_PREVIEW = 300

export function MessageItem({ message }: { message: Message }) {
  const [expanded, setExpanded] = useState(false)
  const content = message.content ?? ''
  const isLong = content.length > MAX_PREVIEW
  const preview = isLong && !expanded ? content.slice(0, MAX_PREVIEW) + '…' : content

  return (
    <div className="border-b border-border last:border-0 py-3 px-4">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2">
          <RoleBadge role={message.role} />
          {(message.input_tokens > 0 || message.output_tokens > 0) && (
            <span className="text-[10px] text-muted-foreground">
              {message.input_tokens > 0 && `↑${formatTokens(message.input_tokens)}`}
              {message.output_tokens > 0 && ` ↓${formatTokens(message.output_tokens)}`}
            </span>
          )}
        </div>
        <span className="text-[10px] text-muted-foreground flex-shrink-0">
          {format(new Date(message.created_at), 'HH:mm:ss')}
        </span>
      </div>
      {content && (
        <div>
          <p className="text-xs text-foreground leading-relaxed whitespace-pre-wrap font-mono">
            {preview}
          </p>
          {isLong && (
            <button
              onClick={() => setExpanded((v) => !v)}
              className="mt-1 flex items-center gap-0.5 text-[10px] text-primary hover:underline"
            >
              {expanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
              {expanded ? 'Show less' : 'Show more'}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
