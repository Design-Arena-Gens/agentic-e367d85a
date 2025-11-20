// Ayurvedic terminology and ontology mapping

export interface AyurvedicHerb {
  sanskritName: string
  latinName: string
  commonNames: string[]
  family: string
  rasaPanchak: {
    rasa: string[] // Taste
    guna: string[] // Properties
    virya: string // Potency
    vipaka: string // Post-digestive effect
  }
  doshaEffect: {
    vata: 'increases' | 'decreases' | 'balances'
    pitta: 'increases' | 'decreases' | 'balances'
    kapha: 'increases' | 'decreases' | 'balances'
  }
  therapeuticUses: string[]
  parts: string[]
}

export interface AyurvedicDisease {
  sanskritName: string
  modernEquivalent: string[]
  dosha: string[]
  symptoms: string[]
  category: string
}

// Sample Ayurvedic herb database
export const ayurvedicHerbs: Record<string, AyurvedicHerb> = {
  haridra: {
    sanskritName: 'Haridra',
    latinName: 'Curcuma longa',
    commonNames: ['Turmeric', 'Haldi'],
    family: 'Zingiberaceae',
    rasaPanchak: {
      rasa: ['Katu (Pungent)', 'Tikta (Bitter)'],
      guna: ['Ruksha (Dry)', 'Laghu (Light)'],
      virya: 'Ushna (Hot)',
      vipaka: 'Katu (Pungent)',
    },
    doshaEffect: {
      vata: 'balances',
      pitta: 'decreases',
      kapha: 'decreases',
    },
    therapeuticUses: [
      'Kushtaghna (Skin diseases)',
      'Krimighna (Antimicrobial)',
      'Vranahara (Wound healing)',
      'Pramehaghna (Diabetes)',
    ],
    parts: ['Rhizome'],
  },
  ashwagandha: {
    sanskritName: 'Ashwagandha',
    latinName: 'Withania somnifera',
    commonNames: ['Indian Ginseng', 'Winter Cherry'],
    family: 'Solanaceae',
    rasaPanchak: {
      rasa: ['Tikta (Bitter)', 'Kashaya (Astringent)', 'Madhura (Sweet)'],
      guna: ['Snigdha (Unctuous)', 'Laghu (Light)'],
      virya: 'Ushna (Hot)',
      vipaka: 'Madhura (Sweet)',
    },
    doshaEffect: {
      vata: 'decreases',
      pitta: 'balances',
      kapha: 'decreases',
    },
    therapeuticUses: [
      'Balya (Strength promoting)',
      'Rasayana (Rejuvenative)',
      'Nidrajanana (Sleep inducing)',
      'Medhya (Memory enhancer)',
    ],
    parts: ['Root', 'Leaf'],
  },
  brahmi: {
    sanskritName: 'Brahmi',
    latinName: 'Bacopa monnieri',
    commonNames: ['Water Hyssop', 'Brahmi'],
    family: 'Plantaginaceae',
    rasaPanchak: {
      rasa: ['Tikta (Bitter)', 'Kashaya (Astringent)', 'Madhura (Sweet)'],
      guna: ['Laghu (Light)'],
      virya: 'Sheeta (Cold)',
      vipaka: 'Madhura (Sweet)',
    },
    doshaEffect: {
      vata: 'decreases',
      pitta: 'decreases',
      kapha: 'balances',
    },
    therapeuticUses: [
      'Medhya (Memory enhancer)',
      'Rasayana (Rejuvenative)',
      'Nidrajanana (Sleep promoting)',
      'Smritiprada (Memory improving)',
    ],
    parts: ['Whole plant'],
  },
  mandukaparni: {
    sanskritName: 'Mandukaparni',
    latinName: 'Centella asiatica',
    commonNames: ['Gotu Kola', 'Indian Pennywort'],
    family: 'Apiaceae',
    rasaPanchak: {
      rasa: ['Tikta (Bitter)', 'Madhura (Sweet)'],
      guna: ['Laghu (Light)'],
      virya: 'Sheeta (Cold)',
      vipaka: 'Madhura (Sweet)',
    },
    doshaEffect: {
      vata: 'balances',
      pitta: 'decreases',
      kapha: 'decreases',
    },
    therapeuticUses: [
      'Medhya (Memory enhancer)',
      'Vranahara (Wound healing)',
      'Kusthaghan (Skin diseases)',
      'Smritiprada (Memory improving)',
    ],
    parts: ['Whole plant'],
  },
}

// Ayurvedic disease mapping
export const ayurvedicDiseases: Record<string, AyurvedicDisease> = {
  jwara: {
    sanskritName: 'Jwara',
    modernEquivalent: ['Fever', 'Pyrexia'],
    dosha: ['Vata', 'Pitta', 'Kapha'],
    symptoms: ['Santapa (Burning)', 'Daha (Heat)', 'Trishna (Thirst)'],
    category: 'Infectious diseases',
  },
  prameha: {
    sanskritName: 'Prameha',
    modernEquivalent: ['Diabetes mellitus', 'Metabolic disorders'],
    dosha: ['Kapha', 'Pitta'],
    symptoms: ['Prabhuta mutrata (Polyuria)', 'Pipasa (Polydipsia)', 'Kshudha (Polyphagia)'],
    category: 'Metabolic disorders',
  },
  shotha: {
    sanskritName: 'Shotha',
    modernEquivalent: ['Inflammation', 'Edema'],
    dosha: ['Vata', 'Pitta', 'Kapha'],
    symptoms: ['Shwayatu (Swelling)', 'Ruk (Pain)', 'Daha (Burning)'],
    category: 'Inflammatory conditions',
  },
  vatavyadhi: {
    sanskritName: 'Vata Vyadhi',
    modernEquivalent: ['Neurological disorders', 'Musculoskeletal disorders'],
    dosha: ['Vata'],
    symptoms: ['Shula (Pain)', 'Kampa (Tremor)', 'Stambha (Stiffness)'],
    category: 'Neurological/Musculoskeletal',
  },
}

// Ontology mapping utilities
export class AyurvedicOntologyMapper {
  // Map Sanskrit name to modern botanical name
  mapToModernName(sanskritName: string): string | null {
    const herb = Object.values(ayurvedicHerbs).find(
      (h) => h.sanskritName.toLowerCase() === sanskritName.toLowerCase()
    )
    return herb?.latinName || null
  }

  // Map modern name to Sanskrit
  mapToSanskritName(latinName: string): string | null {
    const herb = Object.values(ayurvedicHerbs).find(
      (h) => h.latinName.toLowerCase() === latinName.toLowerCase()
    )
    return herb?.sanskritName || null
  }

  // Map Ayurvedic disease to modern equivalent
  mapDiseaseToModern(sanskritDisease: string): string[] {
    const disease = Object.values(ayurvedicDiseases).find(
      (d) => d.sanskritName.toLowerCase() === sanskritDisease.toLowerCase()
    )
    return disease?.modernEquivalent || []
  }

  // Get therapeutic indications
  getTherapeuticUses(herbName: string): string[] {
    const herb = Object.values(ayurvedicHerbs).find(
      (h) =>
        h.sanskritName.toLowerCase() === herbName.toLowerCase() ||
        h.latinName.toLowerCase() === herbName.toLowerCase()
    )
    return herb?.therapeuticUses || []
  }

  // Get dosha effects
  getDoshaEffects(herbName: string) {
    const herb = Object.values(ayurvedicHerbs).find(
      (h) =>
        h.sanskritName.toLowerCase() === herbName.toLowerCase() ||
        h.latinName.toLowerCase() === herbName.toLowerCase()
    )
    return herb?.doshaEffect || null
  }

  // Search herbs by therapeutic use
  searchByTherapeuticUse(use: string): AyurvedicHerb[] {
    return Object.values(ayurvedicHerbs).filter((herb) =>
      herb.therapeuticUses.some((u) => u.toLowerCase().includes(use.toLowerCase()))
    )
  }

  // Search herbs by dosha effect
  searchByDoshaEffect(dosha: 'vata' | 'pitta' | 'kapha', effect: 'increases' | 'decreases' | 'balances'): AyurvedicHerb[] {
    return Object.values(ayurvedicHerbs).filter((herb) => herb.doshaEffect[dosha] === effect)
  }

  // Get all herbs
  getAllHerbs(): AyurvedicHerb[] {
    return Object.values(ayurvedicHerbs)
  }

  // Get all diseases
  getAllDiseases(): AyurvedicDisease[] {
    return Object.values(ayurvedicDiseases)
  }
}

// Rasa (taste) to chemical constituent mapping
export const rasaToConstituent: Record<string, string[]> = {
  'Madhura (Sweet)': ['Carbohydrates', 'Proteins', 'Fats'],
  'Amla (Sour)': ['Organic acids', 'Ascorbic acid'],
  'Lavana (Salty)': ['Mineral salts', 'Sodium chloride'],
  'Katu (Pungent)': ['Alkaloids', 'Essential oils', 'Phenolics'],
  'Tikta (Bitter)': ['Alkaloids', 'Glycosides', 'Flavonoids'],
  'Kashaya (Astringent)': ['Tannins', 'Polyphenols'],
}

// Guna (properties) to pharmacological activity mapping
export const gunaToActivity: Record<string, string[]> = {
  'Laghu (Light)': ['Easy digestion', 'Metabolism enhancement'],
  'Guru (Heavy)': ['Nutritive', 'Building'],
  'Sheeta (Cold)': ['Anti-inflammatory', 'Cooling'],
  'Ushna (Hot)': ['Digestive', 'Stimulant'],
  'Snigdha (Unctuous)': ['Lubricating', 'Nourishing'],
  'Ruksha (Dry)': ['Absorbing', 'Reducing'],
  'Tikshna (Sharp)': ['Penetrating', 'Fast acting'],
  'Mridu (Soft)': ['Soothing', 'Gentle'],
}
