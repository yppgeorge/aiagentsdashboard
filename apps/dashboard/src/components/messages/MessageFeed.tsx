import { useEffect, useRef } from 'react'
import type { Message } from '../../types'
import { MessageItem } from './MessageItem'
import { PageLoader } from '../shared/LoadingSpinner'

interface Props {
  messages: Message[]
  loading: boolean
  autoScroll?: boolean
}

export function MessageFeed({ messages, loading, autoScroll = true }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (autoScroll) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages.length, autoScroll])

  if (loading) return <PageLoader />

  if (messages.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-sm text-muted-foreground">
        No messages yet
      </div>
    )
  }

  return (
    <div className="overflow-y-auto flex-1">
      {messages.map((msg) => (
        <MessageItem key={msg.id} message={msg} />
      ))}
      <div ref={bottomRef} />
    </div>
  )
}
