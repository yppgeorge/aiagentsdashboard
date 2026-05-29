import { BaseEdge, EdgeLabelRenderer, getBezierPath, type EdgeProps } from '@xyflow/react'
import type { AgentLink } from '../../types'

export function MessageEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps & { data?: { link: AgentLink } }) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  })

  const count = data?.link.message_count ?? 0

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{ stroke: data?.link.is_active ? '#6366f1' : '#94a3b8', strokeWidth: 1.5 }}
      />
      {count > 0 && (
        <EdgeLabelRenderer>
          <div
            style={{ transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)` }}
            className="absolute pointer-events-none"
          >
            <span className="bg-card border border-border text-[10px] text-muted-foreground px-1.5 py-0.5 rounded-full">
              {count}
            </span>
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  )
}
