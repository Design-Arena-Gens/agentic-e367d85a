import { NextRequest, NextResponse } from 'next/server'
import { AyurvedicNER, preprocessAyurvedicText } from '@/lib/ner-extraction'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { text } = body

    if (!text) {
      return NextResponse.json({ error: 'Text required' }, { status: 400 })
    }

    // Preprocess text
    const processed = preprocessAyurvedicText(text)

    // Extract entities and relations
    const ner = new AyurvedicNER()
    const result = ner.extract(processed)
    const preparations = ner.extractPreparations(processed)

    return NextResponse.json({
      ...result,
      preparations,
      originalText: text,
      processedText: processed,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Extraction error:', error)
    return NextResponse.json({ error: 'Extraction failed' }, { status: 500 })
  }
}
