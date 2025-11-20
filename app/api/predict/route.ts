import { NextRequest, NextResponse } from 'next/server'
import { TargetPredictionModel, DiseaseAssociationModel } from '@/lib/prediction-models'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { compound, model = 'ml' } = body

    if (!compound) {
      return NextResponse.json({ error: 'Compound name or SMILES required' }, { status: 400 })
    }

    // Initialize prediction models
    const targetModel = new TargetPredictionModel(model)
    const diseaseModel = new DiseaseAssociationModel()

    // Predict targets
    const targets = await targetModel.predict(compound)

    // Predict diseases based on targets
    const targetIds = targets.map((t) => t.targetId)
    const diseases = await diseaseModel.predict(targetIds)

    return NextResponse.json({
      compound,
      targets,
      diseases,
      model: targetModel.getModelInfo(),
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Prediction error:', error)
    return NextResponse.json({ error: 'Prediction failed' }, { status: 500 })
  }
}
