// Named Entity Recognition for Ayurvedic texts

export interface ExtractedEntity {
  text: string
  type: 'herb' | 'compound' | 'disease' | 'dosage' | 'preparation' | 'symptom'
  start: number
  end: number
  confidence: number
  metadata?: Record<string, any>
}

export interface ExtractionResult {
  entities: ExtractedEntity[]
  relations: Array<{
    source: ExtractedEntity
    target: ExtractedEntity
    type: string
  }>
}

// Simple NER implementation using pattern matching
export class AyurvedicNER {
  private herbPatterns: RegExp[]
  private compoundPatterns: RegExp[]
  private diseasePatterns: RegExp[]
  private dosagePatterns: RegExp[]

  constructor() {
    // Common herb name patterns
    this.herbPatterns = [
      /\b(curcuma longa|turmeric|haridra)\b/gi,
      /\b(withania somnifera|ashwagandha)\b/gi,
      /\b(bacopa monnieri|brahmi)\b/gi,
      /\b(centella asiatica|mandukaparni|gotu kola)\b/gi,
      /\b(ocimum sanctum|tulsi|holy basil)\b/gi,
      /\b(azadirachta indica|neem)\b/gi,
      /\b(tinospora cordifolia|guduchi)\b/gi,
    ]

    // Compound patterns
    this.compoundPatterns = [
      /\b(curcumin|demethoxycurcumin)\b/gi,
      /\b(withanolide[s]?)\b/gi,
      /\b(bacoside[s]?)\b/gi,
      /\b(asiaticoside|madecassoside)\b/gi,
      /\b(alkaloid[s]?|flavonoid[s]?|terpenoid[s]?|glycoside[s]?)\b/gi,
    ]

    // Disease patterns
    this.diseasePatterns = [
      /\b(jwara|fever|pyrexia)\b/gi,
      /\b(prameha|diabetes)\b/gi,
      /\b(shotha|inflammation|edema)\b/gi,
      /\b(vata vyadhi|neurological disorder[s]?)\b/gi,
      /\b(cancer|carcinoma|tumor)\b/gi,
      /\b(alzheimer[']?s|dementia)\b/gi,
    ]

    // Dosage patterns
    this.dosagePatterns = [
      /\b(\d+)\s*(mg|g|ml|drops?|tablets?)\b/gi,
      /\b(\d+)\s*to\s*(\d+)\s*(mg|g|ml)\b/gi,
      /\b(twice|thrice|once)\s*(daily|per day)\b/gi,
    ]
  }

  extract(text: string): ExtractionResult {
    const entities: ExtractedEntity[] = []

    // Extract herbs
    this.herbPatterns.forEach((pattern) => {
      let match
      while ((match = pattern.exec(text)) !== null) {
        entities.push({
          text: match[0],
          type: 'herb',
          start: match.index,
          end: match.index + match[0].length,
          confidence: 0.9,
        })
      }
    })

    // Extract compounds
    this.compoundPatterns.forEach((pattern) => {
      let match
      while ((match = pattern.exec(text)) !== null) {
        entities.push({
          text: match[0],
          type: 'compound',
          start: match.index,
          end: match.index + match[0].length,
          confidence: 0.85,
        })
      }
    })

    // Extract diseases
    this.diseasePatterns.forEach((pattern) => {
      let match
      while ((match = pattern.exec(text)) !== null) {
        entities.push({
          text: match[0],
          type: 'disease',
          start: match.index,
          end: match.index + match[0].length,
          confidence: 0.8,
        })
      }
    })

    // Extract dosages
    this.dosagePatterns.forEach((pattern) => {
      let match
      while ((match = pattern.exec(text)) !== null) {
        entities.push({
          text: match[0],
          type: 'dosage',
          start: match.index,
          end: match.index + match[0].length,
          confidence: 0.95,
        })
      }
    })

    // Sort by start position
    entities.sort((a, b) => a.start - b.start)

    // Extract relations
    const relations = this.extractRelations(entities, text)

    return { entities, relations }
  }

  private extractRelations(
    entities: ExtractedEntity[],
    text: string
  ): Array<{ source: ExtractedEntity; target: ExtractedEntity; type: string }> {
    const relations: Array<{ source: ExtractedEntity; target: ExtractedEntity; type: string }> = []

    // Find relations between herbs and diseases (treats)
    for (let i = 0; i < entities.length; i++) {
      const entity = entities[i]
      if (entity.type === 'herb') {
        // Look for diseases within 100 characters
        for (let j = 0; j < entities.length; j++) {
          const other = entities[j]
          if (other.type === 'disease' && Math.abs(entity.start - other.start) < 100) {
            // Check for treatment-indicating words
            const snippet = text.substring(
              Math.min(entity.start, other.start),
              Math.max(entity.end, other.end)
            )
            if (
              /treat[s]?|cure[s]?|used for|effective|remedy|therapeutic/i.test(snippet)
            ) {
              relations.push({
                source: entity,
                target: other,
                type: 'treats',
              })
            }
          }
        }
      }

      // Find relations between herbs and compounds (contains)
      if (entity.type === 'herb') {
        for (let j = 0; j < entities.length; j++) {
          const other = entities[j]
          if (other.type === 'compound' && Math.abs(entity.start - other.start) < 100) {
            const snippet = text.substring(
              Math.min(entity.start, other.start),
              Math.max(entity.end, other.end)
            )
            if (/contain[s]?|rich in|source of|composed of/i.test(snippet)) {
              relations.push({
                source: entity,
                target: other,
                type: 'contains',
              })
            }
          }
        }
      }
    }

    return relations
  }

  // Extract preparation methods
  extractPreparations(text: string): Array<{
    type: string
    description: string
  }> {
    const preparations: Array<{ type: string; description: string }> = []

    const preparationPatterns = [
      { pattern: /churna|powder/gi, type: 'Churna (Powder)' },
      { pattern: /kashaya|decoction/gi, type: 'Kashaya (Decoction)' },
      { pattern: /taila|oil/gi, type: 'Taila (Oil)' },
      { pattern: /ghrita|ghee/gi, type: 'Ghrita (Medicated Ghee)' },
      { pattern: /asava|arishta|fermented/gi, type: 'Asava/Arishta (Fermented)' },
      { pattern: /tablet[s]?|vati/gi, type: 'Vati (Tablet)' },
    ]

    preparationPatterns.forEach(({ pattern, type }) => {
      if (pattern.test(text)) {
        preparations.push({
          type,
          description: `Preparation method: ${type} mentioned in text`,
        })
      }
    })

    return preparations
  }
}

// Text preprocessing utilities
export function preprocessAyurvedicText(text: string): string {
  // Remove extra whitespace
  let processed = text.replace(/\s+/g, ' ').trim()

  // Normalize Sanskrit transliteration variations
  const transliterationMap: Record<string, string> = {
    'ā': 'a',
    'ī': 'i',
    'ū': 'u',
    'ṛ': 'r',
    'ṣ': 'sh',
    'ś': 'sh',
    'ṇ': 'n',
    'ṭ': 't',
    'ḍ': 'd',
  }

  for (const [sanskrit, normalized] of Object.entries(transliterationMap)) {
    processed = processed.replace(new RegExp(sanskrit, 'g'), normalized)
  }

  return processed
}

// OCR post-processing for scanned Ayurvedic texts
export function postprocessOCR(text: string): string {
  // Common OCR errors in Sanskrit/Ayurvedic texts
  const corrections: Record<string, string> = {
    'O': '0',
    'l': '1',
    'S': '5',
  }

  let corrected = text

  // Fix common character misrecognitions
  for (const [wrong, right] of Object.entries(corrections)) {
    // Only in numeric contexts
    corrected = corrected.replace(new RegExp(`(\\d)${wrong}`, 'g'), `$1${right}`)
    corrected = corrected.replace(new RegExp(`${wrong}(\\d)`, 'g'), `${right}$1`)
  }

  return corrected
}
