import { supabase } from '../lib/supabase'
import { useRealtimeChannel } from './useRealtimeChannel'
import type { Message } from '../types'

export function useAgentMessages(agentId: string) {
  return useRealtimeChannel<Message>(
    'messages',
    { column: 'agent_id', value: agentId },
    async () => {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('agent_id', agentId)
        .order('created_at', { ascending: true })
        .limit(200)
      if (error) throw error
      return data ?? []
    },
  )
}

export function useAllMessages(userId: string) {
  return useRealtimeChannel<Message>(
    'messages',
    { column: 'user_id', value: userId },
    async () => {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(500)
      if (error) throw error
      return data ?? []
    },
  )
}
