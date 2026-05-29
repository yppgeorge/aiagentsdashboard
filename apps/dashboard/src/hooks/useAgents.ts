import { supabase } from '../lib/supabase'
import { useRealtimeChannel } from './useRealtimeChannel'
import type { Agent } from '../types'

export function useAgents(userId: string) {
  return useRealtimeChannel<Agent>(
    'agents',
    { column: 'user_id', value: userId },
    async () => {
      const { data, error } = await supabase
        .from('agents')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
      if (error) throw error
      return data ?? []
    },
  )
}
