import { ReactFlow, Background, Controls, MiniMap, type NodeTypes, type EdgeTypes } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import type { Agent, AgentLink } from '../../types'
import { AgentNode } from './AgentNode'
import { MessageEdge } from './MessageEdge'
import { useFlowLayout } from './useFlowLayout'
import { EmptyState } from '../shared/EmptyState'

const nodeTypes: NodeTypes = { agentNode: AgentNode }
const edgeTypes: EdgeTypes = { messageEdge: MessageEdge }

interface Props {
  agents: Agent[]
  links: AgentLink[]
}

export function AgentFlowGraph({ agents, links }: Props) {
  const { nodes, edges } = useFlowLayout(agents, links)

  if (agents.length === 0) return <EmptyState />

  return (
    <div className="w-full h-full min-h-[500px]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={16} size={1} color="#e2e8f0" />
        <Controls />
        <MiniMap
          nodeColor={(n) => {
            const status = (n.data as { agent: Agent }).agent.status
            const colors: Record<Agent['status'], string> = {
              idle: '#94a3b8', active: '#22c55e', error: '#ef4444',
              completed: '#3b82f6', paused: '#f59e0b',
            }
            return colors[status]
          }}
          className="!bg-card !border !border-border"
        />
      </ReactFlow>
    </div>
  )
}
