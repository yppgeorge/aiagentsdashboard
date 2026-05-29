import type Anthropic from '@anthropic-ai/sdk'
import { randomUUID } from 'crypto'
import type { AgentTrackerConfig, TelemetryReporter, TrackMessageOptions, LinkType } from './types'
import { SupabaseReporter } from './supabase-reporter'

export class AgentTracker {
  private reporter: TelemetryReporter
  private config: Required<Omit<AgentTrackerConfig, 'agentId'>> & { agentId?: string }
  private agentId: string | null = null
  private activeSessionId: string | null = null
  private pendingToolCalls = new Map<string, { startedAt: Date; sessionId: string }>()

  constructor(config: AgentTrackerConfig, reporter?: TelemetryReporter) {
    this.config = config as typeof this.config
    this.reporter = reporter ?? new SupabaseReporter(config.supabaseUrl, config.supabaseKey)
  }

  private async ensureAgent(): Promise<string> {
    if (this.agentId) return this.agentId
    this.agentId = await this.reporter.upsertAgent({
      id: this.config.agentId,
      user_id: this.config.userId,
      name: this.config.agentName,
      model: this.config.model ?? 'claude-sonnet-4-6',
      provider: 'anthropic',
      status: 'idle',
      description: this.config.description ?? null,
      last_seen_at: new Date().toISOString(),
    })
    return this.agentId
  }

  async startSession(title?: string): Promise<string> {
    const agentId = await this.ensureAgent()
    const sessionId = await this.reporter.createSession({
      agent_id: agentId,
      user_id: this.config.userId,
      title: title ?? null,
    })
    this.activeSessionId = sessionId
    return sessionId
  }

  async endSession(sessionId?: string): Promise<void> {
    const id = sessionId ?? this.activeSessionId
    if (!id) return
    await this.reporter.updateSession(id, {
      status: 'completed',
      ended_at: new Date().toISOString(),
    })
    if (id === this.activeSessionId) this.activeSessionId = null
  }

  async trackMessage(
    params: Anthropic.MessageCreateParamsNonStreaming,
    options: TrackMessageOptions = {},
  ): Promise<Anthropic.Message> {
    const { default: Anthropic } = await import('@anthropic-ai/sdk')
    const client = new Anthropic()

    const agentId = await this.ensureAgent()
    const sessionId = options.sessionId ?? (await this.startSession(options.taskDescription))

    await this.reporter.updateAgentStatus(agentId, 'active', options.taskDescription ?? null)

    const inputTokensEst = JSON.stringify(params.messages).length / 4

    // Log the user/system messages
    const lastUserMsg = [...params.messages].reverse().find((m) => m.role === 'user')
    if (lastUserMsg) {
      const content = typeof lastUserMsg.content === 'string'
        ? lastUserMsg.content
        : JSON.stringify(lastUserMsg.content)
      await this.reporter.insertMessage({
        session_id: sessionId,
        agent_id: agentId,
        user_id: this.config.userId,
        role: 'user',
        content,
        content_type: 'text',
        input_tokens: Math.round(inputTokensEst),
      })
    }

    let response: Anthropic.Message
    try {
      response = await client.messages.create(params)
    } catch (err) {
      await this.reporter.updateAgentStatus(agentId, 'error', null)
      await this.reporter.updateSession(sessionId, { status: 'error', ended_at: new Date().toISOString() })
      throw err
    }

    // Log assistant response
    const assistantContent = response.content
      .filter((b) => b.type === 'text')
      .map((b) => (b as Anthropic.TextBlock).text)
      .join('\n')

    const assistantMsgId = await this.reporter.insertMessage({
      session_id: sessionId,
      agent_id: agentId,
      user_id: this.config.userId,
      role: 'assistant',
      content: assistantContent || null,
      content_type: 'text',
      input_tokens: response.usage.input_tokens,
      output_tokens: response.usage.output_tokens,
      model: response.model,
      stop_reason: response.stop_reason ?? null,
    })

    // Log tool uses
    const toolUseBlocks = response.content.filter((b) => b.type === 'tool_use') as Anthropic.ToolUseBlock[]
    for (const block of toolUseBlocks) {
      const toolCallId = randomUUID()
      await this.reporter.upsertToolCall({
        id: toolCallId,
        message_id: assistantMsgId,
        session_id: sessionId,
        agent_id: agentId,
        user_id: this.config.userId,
        tool_name: block.name,
        tool_input: block.input,
        status: 'pending',
        started_at: new Date().toISOString(),
      })
      this.pendingToolCalls.set(block.id, { startedAt: new Date(), sessionId })
    }

    // Update session token totals
    await this.reporter.updateSession(sessionId, {
      input_tokens_total: response.usage.input_tokens,
      output_tokens_total: response.usage.output_tokens,
    })

    await this.reporter.updateAgentStatus(
      agentId,
      response.stop_reason === 'end_turn' ? 'idle' : 'active',
      null,
    )

    return response
  }

  startToolCall(toolName: string, input: unknown): string {
    const id = randomUUID()
    if (this.agentId && this.activeSessionId) {
      this.reporter.upsertToolCall({
        id,
        session_id: this.activeSessionId,
        agent_id: this.agentId,
        user_id: this.config.userId,
        tool_name: toolName,
        tool_input: input,
        status: 'running',
        started_at: new Date().toISOString(),
      })
      this.pendingToolCalls.set(id, { startedAt: new Date(), sessionId: this.activeSessionId })
    }
    return id
  }

  completeToolCall(toolCallId: string, result: unknown): void {
    const pending = this.pendingToolCalls.get(toolCallId)
    if (!pending || !this.agentId) return
    const durationMs = Date.now() - pending.startedAt.getTime()
    this.reporter.upsertToolCall({
      id: toolCallId,
      session_id: pending.sessionId,
      agent_id: this.agentId,
      user_id: this.config.userId,
      tool_name: '',
      tool_result: result,
      status: 'completed',
      completed_at: new Date().toISOString(),
      duration_ms: durationMs,
    })
    this.pendingToolCalls.delete(toolCallId)
  }

  failToolCall(toolCallId: string, error: unknown): void {
    const pending = this.pendingToolCalls.get(toolCallId)
    if (!pending || !this.agentId) return
    const durationMs = Date.now() - pending.startedAt.getTime()
    this.reporter.upsertToolCall({
      id: toolCallId,
      session_id: pending.sessionId,
      agent_id: this.agentId,
      user_id: this.config.userId,
      tool_name: '',
      tool_result: { error: error instanceof Error ? error.message : String(error) },
      status: 'error',
      completed_at: new Date().toISOString(),
      duration_ms: durationMs,
    })
    this.pendingToolCalls.delete(toolCallId)
  }

  async linkToAgent(targetAgentId: string, linkType: LinkType = 'message'): Promise<void> {
    const agentId = await this.ensureAgent()
    await this.reporter.upsertAgentLink({
      user_id: this.config.userId,
      source_agent_id: agentId,
      target_agent_id: targetAgentId,
      link_type: linkType,
      is_active: true,
    })
    // Deactivate after 5 seconds
    setTimeout(async () => {
      await this.reporter.upsertAgentLink({
        user_id: this.config.userId,
        source_agent_id: agentId,
        target_agent_id: targetAgentId,
        link_type: linkType,
        is_active: false,
      })
    }, 5000)
  }

  get currentAgentId(): string | null {
    return this.agentId
  }

  get currentSessionId(): string | null {
    return this.activeSessionId
  }
}
