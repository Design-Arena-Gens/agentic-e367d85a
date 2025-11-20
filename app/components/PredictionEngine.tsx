'use client'

import { useState } from 'react'
import { Brain, Target, Dna, TrendingUp, Search, Play, Loader2, CheckCircle } from 'lucide-react'

const predictionModels = [
  { id: 'ml', name: 'Machine Learning', type: 'Random Forest', accuracy: 0.87 },
  { id: 'dl', name: 'Deep Learning', type: 'Neural Network', accuracy: 0.92 },
  { id: 'docking', name: 'Molecular Docking', type: 'AutoDock Vina', accuracy: 0.85 },
  { id: 'similarity', name: 'Chemical Similarity', type: 'Tanimoto', accuracy: 0.78 },
]

const samplePredictions = [
  {
    compound: 'Curcumin',
    smiles: 'C1=CC(=C(C=C1/C=C/C(=O)CC(=O)/C=C/C2=CC(=C(C=C2)O)OC)O)OC',
    targets: [
      { name: 'COX-2', score: 0.94, evidence: 'High', mechanism: 'Inhibitor' },
      { name: 'NF-κB', score: 0.89, evidence: 'High', mechanism: 'Inhibitor' },
      { name: 'TNF-α', score: 0.82, evidence: 'Medium', mechanism: 'Suppressor' },
    ],
    diseases: [
      { name: 'Inflammation', score: 0.91, pathway: 'COX-2/NF-κB' },
      { name: 'Cancer', score: 0.85, pathway: 'Apoptosis' },
      { name: 'Alzheimer\'s', score: 0.78, pathway: 'Neuroprotection' },
    ],
  },
]

export default function PredictionEngine() {
  const [compoundInput, setCompoundInput] = useState('')
  const [predicting, setPredicting] = useState(false)
  const [results, setResults] = useState<any>(null)
  const [selectedModel, setSelectedModel] = useState('ml')

  const handlePredict = async () => {
    setPredicting(true)

    // Simulate prediction
    setTimeout(() => {
      setResults(samplePredictions[0])
      setPredicting(false)
    }, 3000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Target Prediction & Prioritization</h2>
        <p className="text-gray-600">
          Predict molecular targets and disease associations for phytochemical compounds
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="border rounded-lg p-6 bg-white">
            <div className="flex items-center mb-4">
              <Search className="h-5 w-5 text-ayur-600 mr-2" />
              <h3 className="text-lg font-semibold">Compound Input</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Compound Name or SMILES
                </label>
                <input
                  type="text"
                  value={compoundInput}
                  onChange={(e) => setCompoundInput(e.target.value)}
                  placeholder="Enter compound name (e.g., Curcumin) or SMILES notation"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-ayur-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prediction Model
                </label>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-ayur-500 focus:border-transparent"
                >
                  {predictionModels.map((model) => (
                    <option key={model.id} value={model.id}>
                      {model.name} - {model.type} (Acc: {(model.accuracy * 100).toFixed(0)}%)
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handlePredict}
                disabled={!compoundInput || predicting}
                className="w-full bg-ayur-600 text-white px-6 py-3 rounded-lg hover:bg-ayur-700 disabled:opacity-50 flex items-center justify-center"
              >
                {predicting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    Predicting...
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5 mr-2" />
                    Run Prediction
                  </>
                )}
              </button>
            </div>
          </div>

          {results && (
            <>
              <div className="border rounded-lg p-6 bg-white">
                <div className="flex items-center mb-4">
                  <Target className="h-5 w-5 text-amber-600 mr-2" />
                  <h3 className="text-lg font-semibold">Predicted Molecular Targets</h3>
                </div>

                <div className="space-y-3">
                  {results.targets.map((target: any, idx: number) => (
                    <TargetCard key={idx} target={target} />
                  ))}
                </div>
              </div>

              <div className="border rounded-lg p-6 bg-white">
                <div className="flex items-center mb-4">
                  <Dna className="h-5 w-5 text-red-600 mr-2" />
                  <h3 className="text-lg font-semibold">Disease Associations</h3>
                </div>

                <div className="space-y-3">
                  {results.diseases.map((disease: any, idx: number) => (
                    <DiseaseCard key={idx} disease={disease} />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="space-y-6">
          <div className="border rounded-lg p-6 bg-gradient-to-br from-purple-50 to-pink-50">
            <div className="flex items-center mb-4">
              <Brain className="h-5 w-5 text-purple-600 mr-2" />
              <h3 className="text-lg font-semibold">Prediction Models</h3>
            </div>

            <div className="space-y-3">
              {predictionModels.map((model) => (
                <ModelCard key={model.id} model={model} />
              ))}
            </div>
          </div>

          <div className="border rounded-lg p-6 bg-white">
            <h3 className="text-lg font-semibold mb-4">Quick Search</h3>
            <div className="space-y-2">
              <button
                onClick={() => setCompoundInput('Curcumin')}
                className="w-full text-left px-3 py-2 bg-gray-50 rounded hover:bg-gray-100 text-sm"
              >
                Curcumin
              </button>
              <button
                onClick={() => setCompoundInput('Withanolide A')}
                className="w-full text-left px-3 py-2 bg-gray-50 rounded hover:bg-gray-100 text-sm"
              >
                Withanolide A
              </button>
              <button
                onClick={() => setCompoundInput('Bacoside A')}
                className="w-full text-left px-3 py-2 bg-gray-50 rounded hover:bg-gray-100 text-sm"
              >
                Bacoside A
              </button>
              <button
                onClick={() => setCompoundInput('Asiaticoside')}
                className="w-full text-left px-3 py-2 bg-gray-50 rounded hover:bg-gray-100 text-sm"
              >
                Asiaticoside
              </button>
            </div>
          </div>

          <div className="border rounded-lg p-6 bg-gradient-to-br from-blue-50 to-cyan-50">
            <h3 className="text-lg font-semibold mb-4">Prediction Metrics</h3>
            <div className="space-y-3">
              <MetricItem label="Accuracy" value="92%" />
              <MetricItem label="Precision" value="89%" />
              <MetricItem label="Recall" value="87%" />
              <MetricItem label="F1 Score" value="88%" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border rounded-lg p-6 bg-white">
          <h3 className="text-lg font-semibold mb-3">Feature Extraction</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center">
              <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
              Molecular descriptors
            </li>
            <li className="flex items-center">
              <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
              Fingerprints (MACCS, Morgan)
            </li>
            <li className="flex items-center">
              <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
              Pharmacophore features
            </li>
          </ul>
        </div>

        <div className="border rounded-lg p-6 bg-white">
          <h3 className="text-lg font-semibold mb-3">Validation Methods</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center">
              <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
              Cross-validation (5-fold)
            </li>
            <li className="flex items-center">
              <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
              External test set
            </li>
            <li className="flex items-center">
              <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
              Literature validation
            </li>
          </ul>
        </div>

        <div className="border rounded-lg p-6 bg-white">
          <h3 className="text-lg font-semibold mb-3">Data Sources</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center">
              <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
              ChEMBL bioactivity data
            </li>
            <li className="flex items-center">
              <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
              BindingDB interactions
            </li>
            <li className="flex items-center">
              <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
              PubMed literature
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function TargetCard({ target }: any) {
  const evidenceColors: any = {
    High: 'bg-green-100 text-green-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Low: 'bg-orange-100 text-orange-800',
  }

  return (
    <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-gray-900">{target.name}</h4>
        <span className="text-lg font-bold text-amber-600">{(target.score * 100).toFixed(0)}%</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">Mechanism: {target.mechanism}</span>
        <span className={`px-2 py-1 rounded text-xs font-medium ${evidenceColors[target.evidence]}`}>
          {target.evidence} Evidence
        </span>
      </div>
      <div className="mt-2 bg-gray-200 rounded-full h-2">
        <div
          className="bg-amber-600 h-2 rounded-full"
          style={{ width: `${target.score * 100}%` }}
        />
      </div>
    </div>
  )
}

function DiseaseCard({ disease }: any) {
  return (
    <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-gray-900">{disease.name}</h4>
        <span className="text-lg font-bold text-red-600">{(disease.score * 100).toFixed(0)}%</span>
      </div>
      <div className="text-sm text-gray-600">Pathway: {disease.pathway}</div>
      <div className="mt-2 bg-gray-200 rounded-full h-2">
        <div
          className="bg-red-600 h-2 rounded-full"
          style={{ width: `${disease.score * 100}%` }}
        />
      </div>
    </div>
  )
}

function ModelCard({ model }: any) {
  return (
    <div className="p-4 bg-white rounded-lg border">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-gray-900">{model.name}</h4>
        <span className="text-sm font-bold text-purple-600">{(model.accuracy * 100).toFixed(0)}%</span>
      </div>
      <div className="text-sm text-gray-600">{model.type}</div>
      <div className="mt-2 bg-gray-200 rounded-full h-1.5">
        <div
          className="bg-purple-600 h-1.5 rounded-full"
          style={{ width: `${model.accuracy * 100}%` }}
        />
      </div>
    </div>
  )
}

function MetricItem({ label, value }: any) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-600">{label}</span>
      <span className="text-sm font-bold text-blue-600">{value}</span>
    </div>
  )
}
