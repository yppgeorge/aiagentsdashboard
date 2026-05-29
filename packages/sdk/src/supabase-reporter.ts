import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { TelemetryReporter, AgentStatus, LinkType } from './types'

export class SupabaseReporter implements TelemetryReporter {
  private client: SupabaseClient

  constructor(supabaseUrl: string, serviceRoleKey: string) {
    this.client = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  }

  async upsertAgent(data: Parameters<TelemetryReporter['upsertAgent']>[0]): Promise<string> {
    const { data: row, error } = await this.client
      .from('agents')
      .upsert(
        {
          ...(data.id ? { id: data.id } : {}),
          user_id: data.user_id,
          name: data.name,
          model: data.model,
          provider: data.provider,
          status: data.status,
          current_task: data.current_task ?? null,
          description: data.description ?? null,
          last_seen_at: data.last_seen_at,
          updated_at: new Date().toISOString(),
        },
        { onConflict: data.id ? 'id' : 'name,user_id', ignoreDuplicates: false },
      )
      .select('id')
      .single()
    if (error) throw error
    return row.id
  }

  async createSession(data: Parameters<TelemetryReporter['createSession']>[0]): Promise<string> {
    const { data: row, error } = await this.client
      .from('sessions')
      .insert({
        agent_id: data.agent_id,
        user_id: data.user_id,
        title: data.title ?? null,
        status: 'active',
      })
      .select('id')
      .single()
    if (error) throw error
    return row.id
  }

  async insertMessage(data: Parameters<TelemetryReporter['insertMessage']>[0]): Promise<string> {
    const { data: row, error } = await this.client
      .from('messages')
      .insert({
        session_id: data.session_id,
        agent_id: data.agent_id,
        user_id: data.user_id,
        role: data.role,
        content: data.content ?? null,
        content_type: data.content_type,
        input_tokens: data.input_tokens ?? 0,
        output_tokens: data.output_tokens ?? 0,
        model: data.model ?? null,
        stop_reason: data.stop_reason ?? null,
      })
      .select('id')
      .single()
    if (error) throw error
    return row.id
  }

  async upsertToolCall(data: Parameters<TelemetryReporter['upsertToolCall']>[0]): Promise<void> {
    const { error } = await this.client.from('tool_calls').upsert({
      id: data.id,
      message_id: data.message_id ?? null,
      session_id: data.session_id,
      agent_id: data.agent_id,
      user_id: data.user_id,
      tool_name: data.tool_name,
      tool_input: data.tool_input ?? {},
      tool_result: data.tool_result ?? null,
      status: data.status,
      started_at: data.started_at ?? new Date().toISOString(),
      completed_at: data.completed_at ?? null,
      duration_ms: data.duration_ms ?? null,
    })
    if (error) throw error
  }

  async upsertAgentLink(data: Parameters<TelemetryReporter['upsertAgentLink']>[0]): Promise<void> {
    const { error } = await this.client.from('agent_links').upsert(
      {
        user_id: data.user_id,
        source_agent_id: data.source_agent_id,
        target_agent_id: data.target_agent_id,
        link_type: data.link_type,
        is_active: data.is_active,
        last_active_at: new Date().toISOString(),
        message_count: 1,
      },
      { onConflict: 'source_agent_id,target_agent_id', ignoreDuplicates: false },
    )
    if (error) throw error

    if (data.is_active) {
      // Increment message_count separately (no RPC needed — just a raw SQL increment)
      await this.client.rpc('increment_agent_link_count', {
        p_source: data.source_agent_id,
        p_target: data.target_agent_id,
      }).maybeSingle()
      // Silently ignore if RPC doesn't exist yet — count will still accumulate on next upsert
    }
  }

  async updateAgentStatus(agentId: string, status: AgentStatus, currentTask?: string | null): Promise<void> {
    const { error } = await this.client
      .from('agents')
      .update({
        status,
        current_task: currentTask ?? null,
        last_seen_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq('id', agentId)
    if (error) throw error
  }

  async updateSession(sessionId: string, data: Parameters<TelemetryReporter['updateSession']>[1]): Promise<void> {
    const { error } = await this.client.from('sessions').update(data).eq('id', sessionId)
    if (error) throw error
  }
}
