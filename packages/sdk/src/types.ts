export type AgentStatus = 'idle' | 'active' | 'error' | 'completed' | 'paused'
export type LinkType = 'message' | 'spawn' | 'delegate' | 'result'

export interface AgentTrackerConfig {
  supabaseUrl: string
  supabaseKey: string
  userId: string
  agentName: string
  agentId?: string
  model?: string
  description?: string
}

export interface TrackMessageOptions {
  sessionId?: string
  taskDescription?: string
}

export interface TelemetryReporter {
  upsertAgent(data: {
    id?: string
    user_id: string
    name: string
    model: string
    provider: string
    status: AgentStatus
    current_task?: string | null
    description?: string | null
    last_seen_at: string
  }): Promise<string>

  createSession(data: {
    agent_id: string
    user_id: string
    title?: string | null
  }): Promise<string>

  insertMessage(data: {
    session_id: string
    agent_id: string
    user_id: string
    role: 'user' | 'assistant' | 'tool' | 'system'
    content?: string | null
    content_type: 'text' | 'tool_use' | 'tool_result' | 'image'
    input_tokens?: number
    output_tokens?: number
    model?: string | null
    stop_reason?: string | null
  }): Promise<string>

  upsertToolCall(data: {
    id: string
    message_id?: string | null
    session_id: string
    agent_id: string
    user_id: string
    tool_name: string
    tool_input?: unknown
    tool_result?: unknown
    status: 'pending' | 'running' | 'completed' | 'error'
    started_at?: string
    completed_at?: string | null
    duration_ms?: number | null
  }): Promise<void>

  upsertAgentLink(data: {
    user_id: string
    source_agent_id: string
    target_agent_id: string
    link_type: LinkType
    is_active: boolean
  }): Promise<void>

  updateAgentStatus(agentId: string, status: AgentStatus, currentTask?: string | null): Promise<void>

  updateSession(sessionId: string, data: {
    status?: 'active' | 'completed' | 'error' | 'aborted'
    ended_at?: string | null
    input_tokens_total?: number
    output_tokens_total?: number
  }): Promise<void>
}
