import { supabase } from '../lib/supabase'
import { useRealtimeChannel } from './useRealtimeChannel'
import type { Session } from '../types'

export function useSessions(agentId: string) {
  return useRealtimeChannel<Session>(
    'sessions',
    { column: 'agent_id', value: agentId },
    async () => {
      const { data, error } = await supabase
        .from('sessions')
        .select('*')
        .eq('agent_id', agentId)
        .order('started_at', { ascending: false })
        .limit(50)
      if (error) throw error
      return data ?? []
    },
  )
}
