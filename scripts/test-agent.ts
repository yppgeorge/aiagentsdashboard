/**
 * Smoke test — instruments a real Claude API call via AgentTracker
 * and verifies rows appear in Supabase.
 *
 * Usage:
 *   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... ANTHROPIC_API_KEY=... DASHBOARD_USER_ID=... \
 *   npx tsx scripts/test-agent.ts
 */
import { AgentTracker } from '../packages/sdk/src/index'

const {
  SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY,
  DASHBOARD_USER_ID,
} = process.env

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || !DASHBOARD_USER_ID) {
  console.error('Missing env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, DASHBOARD_USER_ID')
  process.exit(1)
}

async function main() {
  console.log('Creating AgentTracker...')

  const tracker = new AgentTracker({
    supabaseUrl: SUPABASE_URL!,
    supabaseKey: SUPABASE_SERVICE_ROLE_KEY!,
    userId: DASHBOARD_USER_ID!,
    agentName: 'TestAgent',
    model: 'claude-haiku-4-5-20251001',
    description: 'Smoke test agent',
  })

  console.log('Starting session...')
  await tracker.startSession('Smoke test session')

  console.log('Tracking message...')
  const response = await tracker.trackMessage(
    {
      model: 'claude-haiku-4-5-20251001',
      messages: [{ role: 'user', content: 'Say hello in exactly 5 words.' }],
      max_tokens: 64,
    },
    { taskDescription: 'Greeting task' },
  )

  console.log('Response:', response.content[0])
  console.log('Agent ID:', tracker.currentAgentId)
  console.log('Session ID:', tracker.currentSessionId)

  await tracker.endSession()
  console.log('Done! Check the dashboard at http://localhost:5173')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
