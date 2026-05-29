import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { format } from 'date-fns'
import type { Session } from '../../types'

interface Props {
  sessions: Session[]
}

export function TokenUsageChart({ sessions }: Props) {
  const data = [...sessions]
    .sort((a, b) => new Date(a.started_at).getTime() - new Date(b.started_at).getTime())
    .slice(-20)
    .map((s) => ({
      time: format(new Date(s.started_at), 'MM/dd HH:mm'),
      input: s.input_tokens_total,
      output: s.output_tokens_total,
    }))

  if (data.length === 0) return null

  return (
    <div className="h-24">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <XAxis dataKey="time" hide />
          <Tooltip
            contentStyle={{ fontSize: 11, borderRadius: 6 }}
            formatter={(v: number, name: string) => [v.toLocaleString(), name]}
          />
          <Area type="monotone" dataKey="input" stackId="1" stroke="#6366f1" fill="#6366f120" strokeWidth={1.5} name="Input tokens" />
          <Area type="monotone" dataKey="output" stackId="1" stroke="#22c55e" fill="#22c55e20" strokeWidth={1.5} name="Output tokens" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
