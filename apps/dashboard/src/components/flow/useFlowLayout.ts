import { useMemo } from 'react'
import dagre from 'dagre'
import type { Agent, AgentLink } from '../../types'

const NODE_WIDTH = 180
const NODE_HEIGHT = 70

export function useFlowLayout(agents: Agent[], links: AgentLink[]) {
  return useMemo(() => {
    const g = new dagre.graphlib.Graph()
    g.setDefaultEdgeLabel(() => ({}))
    g.setGraph({ rankdir: 'LR', marginx: 40, marginy: 40, ranksep: 80, nodesep: 40 })

    for (const agent of agents) {
      g.setNode(agent.id, { width: NODE_WIDTH, height: NODE_HEIGHT })
    }
    for (const link of links) {
      g.setEdge(link.source_agent_id, link.target_agent_id)
    }

    dagre.layout(g)

    const nodes = agents.map((agent) => {
      const pos = g.node(agent.id)
      return {
        id: agent.id,
        type: 'agentNode',
        position: { x: pos.x - NODE_WIDTH / 2, y: pos.y - NODE_HEIGHT / 2 },
        data: { agent },
      }
    })

    const edges = links.map((link) => ({
      id: link.id,
      source: link.source_agent_id,
      target: link.target_agent_id,
      type: 'messageEdge',
      animated: link.is_active,
      data: { link },
    }))

    return { nodes, edges }
  }, [agents, links])
}
