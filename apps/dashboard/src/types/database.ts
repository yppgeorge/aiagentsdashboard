export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          display_name: string
          avatar_url: string | null
          created_at: string
        }
        Insert: {
          id: string
          display_name: string
          avatar_url?: string | null
          created_at?: string
        }
        Update: {
          display_name?: string
          avatar_url?: string | null
        }
      }
      agents: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          model: string
          provider: string
          status: 'idle' | 'active' | 'error' | 'completed' | 'paused'
          current_task: string | null
          metadata: Json
          last_seen_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          description?: string | null
          model?: string
          provider?: string
          status?: 'idle' | 'active' | 'error' | 'completed' | 'paused'
          current_task?: string | null
          metadata?: Json
          last_seen_at?: string | null
        }
        Update: {
          name?: string
          description?: string | null
          model?: string
          provider?: string
          status?: 'idle' | 'active' | 'error' | 'completed' | 'paused'
          current_task?: string | null
          metadata?: Json
          last_seen_at?: string | null
          updated_at?: string
        }
      }
      sessions: {
        Row: {
          id: string
          agent_id: string
          user_id: string
          title: string | null
          status: 'active' | 'completed' | 'error' | 'aborted'
          started_at: string
          ended_at: string | null
          input_tokens_total: number
          output_tokens_total: number
          metadata: Json
        }
        Insert: {
          id?: string
          agent_id: string
          user_id: string
          title?: string | null
          status?: 'active' | 'completed' | 'error' | 'aborted'
          started_at?: string
          ended_at?: string | null
          input_tokens_total?: number
          output_tokens_total?: number
          metadata?: Json
        }
        Update: {
          title?: string | null
          status?: 'active' | 'completed' | 'error' | 'aborted'
          ended_at?: string | null
          input_tokens_total?: number
          output_tokens_total?: number
          metadata?: Json
        }
      }
      messages: {
        Row: {
          id: string
          session_id: string
          agent_id: string
          user_id: string
          role: 'user' | 'assistant' | 'tool' | 'system'
          content: string | null
          content_type: 'text' | 'tool_use' | 'tool_result' | 'image'
          input_tokens: number
          output_tokens: number
          model: string | null
          stop_reason: string | null
          created_at: string
        }
        Insert: {
          id?: string
          session_id: string
          agent_id: string
          user_id: string
          role: 'user' | 'assistant' | 'tool' | 'system'
          content?: string | null
          content_type?: 'text' | 'tool_use' | 'tool_result' | 'image'
          input_tokens?: number
          output_tokens?: number
          model?: string | null
          stop_reason?: string | null
          created_at?: string
        }
        Update: {
          content?: string | null
          input_tokens?: number
          output_tokens?: number
          stop_reason?: string | null
        }
      }
      tool_calls: {
        Row: {
          id: string
          message_id: string | null
          session_id: string
          agent_id: string
          user_id: string
          tool_name: string
          tool_input: Json
          tool_result: Json | null
          status: 'pending' | 'running' | 'completed' | 'error'
          started_at: string
          completed_at: string | null
          duration_ms: number | null
        }
        Insert: {
          id?: string
          message_id?: string | null
          session_id: string
          agent_id: string
          user_id: string
          tool_name: string
          tool_input?: Json
          tool_result?: Json | null
          status?: 'pending' | 'running' | 'completed' | 'error'
          started_at?: string
          completed_at?: string | null
          duration_ms?: number | null
        }
        Update: {
          tool_result?: Json | null
          status?: 'pending' | 'running' | 'completed' | 'error'
          completed_at?: string | null
          duration_ms?: number | null
        }
      }
      agent_links: {
        Row: {
          id: string
          user_id: string
          source_agent_id: string
          target_agent_id: string
          link_type: 'message' | 'spawn' | 'delegate' | 'result'
          message_count: number
          last_active_at: string
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          source_agent_id: string
          target_agent_id: string
          link_type?: 'message' | 'spawn' | 'delegate' | 'result'
          message_count?: number
          last_active_at?: string
          is_active?: boolean
        }
        Update: {
          link_type?: 'message' | 'spawn' | 'delegate' | 'result'
          message_count?: number
          last_active_at?: string
          is_active?: boolean
        }
      }
      api_keys: {
        Row: {
          id: string
          user_id: string
          provider: string
          key_hint: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          provider?: string
          key_hint?: string | null
        }
        Update: {
          key_hint?: string | null
        }
      }
    }
  }
}
