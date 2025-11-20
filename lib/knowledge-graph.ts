// Knowledge graph data structures and utilities

export interface KGNode {
  id: string
  label: string
  type: 'herb' | 'compound' | 'target' | 'disease' | 'pathway'
  properties?: Record<string, any>
}

export interface KGEdge {
  id: string
  source: string
  target: string
  type: 'contains' | 'inhibits' | 'activates' | 'associated_with' | 'treats'
  weight?: number
  evidence?: string[]
}

export interface KnowledgeGraph {
  nodes: KGNode[]
  edges: KGEdge[]
}

// Sample knowledge graph data
export const sampleKG: KnowledgeGraph = {
  nodes: [
    {
      id: 'herb:curcuma_longa',
      label: 'Curcuma longa',
      type: 'herb',
      properties: {
        commonName: 'Turmeric',
        ayurvedicName: 'Haridra',
        family: 'Zingiberaceae',
      },
    },
    {
      id: 'compound:curcumin',
      label: 'Curcumin',
      type: 'compound',
      properties: {
        smiles: 'C1=CC(=C(C=C1/C=C/C(=O)CC(=O)/C=C/C2=CC(=C(C=C2)O)OC)O)OC',
        molecularWeight: 368.38,
      },
    },
    {
      id: 'target:cox2',
      label: 'COX-2',
      type: 'target',
      properties: {
        uniprotId: 'P35354',
        fullName: 'Prostaglandin G/H synthase 2',
      },
    },
    {
      id: 'disease:inflammation',
      label: 'Inflammation',
      type: 'disease',
      properties: {
        icd10: 'Various',
        category: 'Inflammatory disorder',
      },
    },
  ],
  edges: [
    {
      id: 'edge:1',
      source: 'herb:curcuma_longa',
      target: 'compound:curcumin',
      type: 'contains',
      weight: 0.95,
      evidence: ['IMPPAT', 'PhytoHub'],
    },
    {
      id: 'edge:2',
      source: 'compound:curcumin',
      target: 'target:cox2',
      type: 'inhibits',
      weight: 0.94,
      evidence: ['ChEMBL', 'PubMed:12345678'],
    },
    {
      id: 'edge:3',
      source: 'target:cox2',
      target: 'disease:inflammation',
      type: 'associated_with',
      weight: 0.98,
      evidence: ['DisGeNET', 'PubMed'],
    },
  ],
}

// Knowledge graph query utilities
export class KGQuery {
  constructor(private kg: KnowledgeGraph) {}

  findNode(id: string): KGNode | undefined {
    return this.kg.nodes.find((n) => n.id === id)
  }

  getNeighbors(nodeId: string): KGNode[] {
    const neighborIds = this.kg.edges
      .filter((e) => e.source === nodeId || e.target === nodeId)
      .map((e) => (e.source === nodeId ? e.target : e.source))

    return this.kg.nodes.filter((n) => neighborIds.includes(n.id))
  }

  findPath(fromId: string, toId: string): KGNode[] {
    // Simple BFS path finding
    const visited = new Set<string>()
    const queue: { node: string; path: string[] }[] = [{ node: fromId, path: [fromId] }]

    while (queue.length > 0) {
      const { node, path } = queue.shift()!

      if (node === toId) {
        return path.map((id) => this.findNode(id)!).filter(Boolean)
      }

      if (visited.has(node)) continue
      visited.add(node)

      const neighbors = this.getNeighbors(node)
      for (const neighbor of neighbors) {
        queue.push({ node: neighbor.id, path: [...path, neighbor.id] })
      }
    }

    return []
  }

  findByType(type: KGNode['type']): KGNode[] {
    return this.kg.nodes.filter((n) => n.type === type)
  }

  getEdges(nodeId: string): KGEdge[] {
    return this.kg.edges.filter((e) => e.source === nodeId || e.target === nodeId)
  }
}

export function createKGQuery(kg: KnowledgeGraph = sampleKG): KGQuery {
  return new KGQuery(kg)
}
