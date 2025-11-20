import { NextRequest, NextResponse } from 'next/server'
import { createKGQuery, sampleKG } from '@/lib/knowledge-graph'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const action = searchParams.get('action')
    const nodeId = searchParams.get('nodeId')
    const fromId = searchParams.get('fromId')
    const toId = searchParams.get('toId')
    const type = searchParams.get('type')

    const kgQuery = createKGQuery(sampleKG)

    switch (action) {
      case 'getNode':
        return NextResponse.json({
          node: kgQuery.findNode(nodeId || ''),
        })

      case 'getNeighbors':
        return NextResponse.json({
          neighbors: kgQuery.getNeighbors(nodeId || ''),
        })

      case 'findPath':
        return NextResponse.json({
          path: kgQuery.findPath(fromId || '', toId || ''),
        })

      case 'findByType':
        return NextResponse.json({
          nodes: kgQuery.findByType(type as any),
        })

      case 'getEdges':
        return NextResponse.json({
          edges: kgQuery.getEdges(nodeId || ''),
        })

      case 'getGraph':
        return NextResponse.json({
          graph: sampleKG,
        })

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error) {
    console.error('Knowledge graph error:', error)
    return NextResponse.json({ error: 'Knowledge graph operation failed' }, { status: 500 })
  }
}
