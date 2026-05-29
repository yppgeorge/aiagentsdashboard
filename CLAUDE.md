# AI Agents Dashboard

Real-time dashboard for monitoring Claude AI agents. Multi-user, auth-protected.

## Structure

- `apps/dashboard/` — Vite + React 19 + TypeScript SPA
- `packages/sdk/` — Agent instrumentation SDK (`@aiagents/sdk`)
- `supabase/` — Schema, migrations, seed data

## Tech Stack

- **Frontend**: Vite + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui
- **Routing**: react-router-dom v7
- **Server State**: TanStack Query v5
- **Flow Graph**: @xyflow/react (React Flow) + dagre
- **Backend**: Supabase (Auth + Postgres + Realtime WebSockets + RLS)
- **Charts**: Recharts
- **Icons**: lucide-react

## Development

```bash
# Install all workspace deps
npm install

# Start dashboard dev server
npm run dev

# Build SDK
npm run build --workspace=packages/sdk
```

## Environment Variables

`apps/dashboard/.env.local`:
```
VITE_SUPABASE_URL=https://akhzpasouhuofkuinzer.supabase.co
VITE_SUPABASE_ANON_KEY=<anon key>
```

`packages/sdk/.env` (server-side only, never commit):
```
SUPABASE_URL=https://akhzpasouhuofkuinzer.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<service role key>
```

## Key Patterns

- All real-time data flows through `useRealtimeChannel.ts` — don't subscribe to Supabase directly in components
- SDK uses service_role key server-side; dashboard uses anon key with RLS
- Agent status is driven by the SDK via upserts — don't manually update agent status in the UI
- React Flow layout is auto-computed via dagre in `useFlowLayout.ts` — don't manually set node positions

## Security Notes

- `SUPABASE_SERVICE_ROLE_KEY` must NEVER go in the browser or be committed
- RLS enforces `user_id = auth.uid()` on all tables — test this after schema changes
- API key hints (last 4 chars only) are stored; full keys are never persisted
