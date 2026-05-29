import type { TelemetryReporter, AgentStatus } from './types'

/**
 * Stub interface for future HTTP/REST-based telemetry reporters.
 * Implement this to support non-Supabase backends or Edge Function proxies.
 */
export abstract class HttpReporter implements TelemetryReporter {
  constructor(protected readonly baseUrl: string, protected readonly apiKey: string) {}

  abstract upsertAgent(data: Parameters<TelemetryReporter['upsertAgent']>[0]): Promise<string>
  abstract createSession(data: Parameters<TelemetryReporter['createSession']>[0]): Promise<string>
  abstract insertMessage(data: Parameters<TelemetryReporter['insertMessage']>[0]): Promise<string>
  abstract upsertToolCall(data: Parameters<TelemetryReporter['upsertToolCall']>[0]): Promise<void>
  abstract upsertAgentLink(data: Parameters<TelemetryReporter['upsertAgentLink']>[0]): Promise<void>
  abstract updateAgentStatus(agentId: string, status: AgentStatus, currentTask?: string | null): Promise<void>
  abstract updateSession(sessionId: string, data: Parameters<TelemetryReporter['updateSession']>[1]): Promise<void>

  protected async post(path: string, body: unknown): Promise<unknown> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${this.apiKey}` },
      body: JSON.stringify(body),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
    return res.json()
  }
}
