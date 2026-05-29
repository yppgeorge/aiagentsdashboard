import type { Database } from './database'

export type Agent = Database['public']['Tables']['agents']['Row']
export type AgentStatus = Agent['status']
export type Session = Database['public']['Tables']['sessions']['Row']
export type Message = Database['public']['Tables']['messages']['Row']
export type ToolCall = Database['public']['Tables']['tool_calls']['Row']
export type AgentLink = Database['public']['Tables']['agent_links']['Row']
export type Profile = Database['public']['Tables']['profiles']['Row']

export type { Database }
