import { NextRequest, NextResponse } from 'next/server'
import { AyurvedicOntologyMapper } from '@/lib/ayurvedic-ontology'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const action = searchParams.get('action')
    const query = searchParams.get('query')

    const mapper = new AyurvedicOntologyMapper()

    switch (action) {
      case 'toModern':
        return NextResponse.json({
          result: mapper.mapToModernName(query || ''),
        })

      case 'toSanskrit':
        return NextResponse.json({
          result: mapper.mapToSanskritName(query || ''),
        })

      case 'therapeuticUse':
        return NextResponse.json({
          herbs: mapper.searchByTherapeuticUse(query || ''),
        })

      case 'allHerbs':
        return NextResponse.json({
          herbs: mapper.getAllHerbs(),
        })

      case 'allDiseases':
        return NextResponse.json({
          diseases: mapper.getAllDiseases(),
        })

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error) {
    console.error('Ontology error:', error)
    return NextResponse.json({ error: 'Ontology operation failed' }, { status: 500 })
  }
}
