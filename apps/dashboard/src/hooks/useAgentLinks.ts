import { supabase } from '../lib/supabase'
import { useRealtimeChannel } from './useRealtimeChannel'
import type { AgentLink } from '../types'

export function useAgentLinks(userId: string) {
  return useRealtimeChannel<AgentLink>(
    'agent_links',
    { column: 'user_id', value: userId },
    async () => {
      const { data, error } = await supabase
        .from('agent_links')
        .select('*')
        .eq('user_id', userId)
      if (error) throw error
      return data ?? []
    },
  )
}
