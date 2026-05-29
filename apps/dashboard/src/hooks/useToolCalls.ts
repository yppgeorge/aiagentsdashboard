import { supabase } from '../lib/supabase'
import { useRealtimeChannel } from './useRealtimeChannel'
import type { ToolCall } from '../types'

export function useToolCalls(agentId: string) {
  return useRealtimeChannel<ToolCall>(
    'tool_calls',
    { column: 'agent_id', value: agentId },
    async () => {
      const { data, error } = await supabase
        .from('tool_calls')
        .select('*')
        .eq('agent_id', agentId)
        .order('started_at', { ascending: false })
        .limit(100)
      if (error) throw error
      return data ?? []
    },
  )
}
