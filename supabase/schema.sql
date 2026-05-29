-- AI Agents Dashboard — full schema
-- Run via: supabase db push  OR  via MCP apply_migration

CREATE TABLE profiles (
  id           UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  avatar_url   TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE agents (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name         TEXT NOT NULL,
  description  TEXT,
  model        TEXT NOT NULL DEFAULT 'claude-sonnet-4-6',
  provider     TEXT NOT NULL DEFAULT 'anthropic',
  status       TEXT NOT NULL DEFAULT 'idle'
               CHECK (status IN ('idle','active','error','completed','paused')),
  current_task TEXT,
  metadata     JSONB DEFAULT '{}',
  last_seen_at TIMESTAMPTZ,
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE sessions (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id            UUID NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
  user_id             UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title               TEXT,
  status              TEXT NOT NULL DEFAULT 'active'
                      CHECK (status IN ('active','completed','error','aborted')),
  started_at          TIMESTAMPTZ DEFAULT NOW(),
  ended_at            TIMESTAMPTZ,
  input_tokens_total  INTEGER DEFAULT 0,
  output_tokens_total INTEGER DEFAULT 0,
  metadata            JSONB DEFAULT '{}'
);

CREATE TABLE messages (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id   UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  agent_id     UUID NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
  user_id      UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role         TEXT NOT NULL CHECK (role IN ('user','assistant','tool','system')),
  content      TEXT,
  content_type TEXT NOT NULL DEFAULT 'text'
               CHECK (content_type IN ('text','tool_use','tool_result','image')),
  input_tokens  INTEGER DEFAULT 0,
  output_tokens INTEGER DEFAULT 0,
  model        TEXT,
  stop_reason  TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE tool_calls (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id   UUID REFERENCES messages(id) ON DELETE CASCADE,
  session_id   UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  agent_id     UUID NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
  user_id      UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  tool_name    TEXT NOT NULL,
  tool_input   JSONB DEFAULT '{}',
  tool_result  JSONB,
  status       TEXT NOT NULL DEFAULT 'pending'
               CHECK (status IN ('pending','running','completed','error')),
  started_at   TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  duration_ms  INTEGER
);

CREATE TABLE agent_links (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  source_agent_id UUID NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
  target_agent_id UUID NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
  link_type       TEXT NOT NULL DEFAULT 'message'
                  CHECK (link_type IN ('message','spawn','delegate','result')),
  message_count   INTEGER DEFAULT 0,
  last_active_at  TIMESTAMPTZ DEFAULT NOW(),
  is_active       BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(source_agent_id, target_agent_id)
);

CREATE TABLE api_keys (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  provider   TEXT NOT NULL DEFAULT 'anthropic',
  key_hint   TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, provider)
);

-- Indexes, RLS, trigger, realtime — see migration: initial_schema
