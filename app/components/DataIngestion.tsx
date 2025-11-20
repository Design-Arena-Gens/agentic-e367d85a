'use client'

import { useState } from 'react'
import { Upload, Database, FileText, Search, Check, Loader2, AlertCircle } from 'lucide-react'

const dataSources = [
  {
    id: 'pubchem',
    name: 'PubChem',
    description: 'Chemical compounds and their biological activities',
    type: 'Database',
    status: 'connected',
  },
  {
    id: 'chembl',
    name: 'ChEMBL',
    description: 'Bioactive molecules with drug-like properties',
    type: 'Database',
    status: 'connected',
  },
  {
    id: 'imppat',
    name: 'IMPPAT',
    description: 'Indian Medicinal Plants, Phytochemistry and Therapeutics',
    type: 'Database',
    status: 'connected',
  },
  {
    id: 'phytohub',
    name: 'PhytoHub',
    description: 'Food phytochemicals and their human metabolites',
    type: 'Database',
    status: 'connected',
  },
  {
    id: 'pubmed',
    name: 'PubMed',
    description: 'Biomedical literature database',
    type: 'Literature',
    status: 'connected',
  },
  {
    id: 'bindingdb',
    name: 'BindingDB',
    description: 'Measured binding affinities for biomolecular complexes',
    type: 'Database',
    status: 'connected',
  },
]

const ayurvedicTexts = [
  'Charaka Samhita',
  'Sushruta Samhita',
  'Ashtanga Hridaya',
  'Bhavaprakasha',
  'Sharangadhara Samhita',
]

export default function DataIngestion() {
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([])
  const [processing, setProcessing] = useState(false)
  const [selectedSource, setSelectedSource] = useState<string | null>(null)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      setProcessing(true)
      const fileNames = Array.from(files).map(f => f.name)

      // Simulate processing
      setTimeout(() => {
        setUploadedFiles([...uploadedFiles, ...fileNames])
        setProcessing(false)
      }, 2000)
    }
  }

  const handleFetch = async (sourceId: string) => {
    setSelectedSource(sourceId)
    setProcessing(true)

    // Simulate data fetching
    setTimeout(() => {
      setProcessing(false)
      setSelectedSource(null)
    }, 3000)
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Ingestion Pipeline</h2>
        <p className="text-gray-600">
          Upload Ayurvedic texts and connect to phytochemical databases for comprehensive analysis
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border rounded-lg p-6 bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="flex items-center mb-4">
            <Upload className="h-6 w-6 text-ayur-600 mr-2" />
            <h3 className="text-xl font-semibold">Upload Ayurvedic Texts</h3>
          </div>

          <div className="mb-4">
            <label className="block w-full">
              <div className="border-2 border-dashed border-ayur-300 rounded-lg p-8 text-center cursor-pointer hover:border-ayur-500 transition-colors bg-white">
                <FileText className="h-12 w-12 text-ayur-500 mx-auto mb-3" />
                <p className="text-gray-700 font-medium mb-1">
                  Drop files here or click to upload
                </p>
                <p className="text-sm text-gray-500">
                  PDF, TXT, DOCX (OCR supported)
                </p>
                <input
                  type="file"
                  className="hidden"
                  multiple
                  accept=".pdf,.txt,.docx"
                  onChange={handleFileUpload}
                />
              </div>
            </label>
          </div>

          <div className="mb-4">
            <h4 className="font-semibold text-gray-700 mb-2">Classical Texts Library</h4>
            <div className="space-y-2">
              {ayurvedicTexts.map((text) => (
                <div
                  key={text}
                  className="flex items-center justify-between bg-white p-3 rounded-lg border"
                >
                  <span className="text-sm text-gray-700">{text}</span>
                  <button className="text-xs bg-ayur-100 text-ayur-700 px-3 py-1 rounded hover:bg-ayur-200">
                    Load
                  </button>
                </div>
              ))}
            </div>
          </div>

          {uploadedFiles.length > 0 && (
            <div className="mt-4">
              <h4 className="font-semibold text-gray-700 mb-2">Uploaded Files</h4>
              <div className="space-y-2">
                {uploadedFiles.map((file, idx) => (
                  <div
                    key={idx}
                    className="flex items-center bg-white p-3 rounded-lg border"
                  >
                    <Check className="h-4 w-4 text-green-600 mr-2" />
                    <span className="text-sm text-gray-700">{file}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {processing && (
            <div className="mt-4 flex items-center justify-center p-4 bg-white rounded-lg border">
              <Loader2 className="h-5 w-5 animate-spin text-ayur-600 mr-2" />
              <span className="text-sm text-gray-700">Processing files...</span>
            </div>
          )}
        </div>

        <div className="border rounded-lg p-6 bg-gradient-to-br from-blue-50 to-cyan-50">
          <div className="flex items-center mb-4">
            <Database className="h-6 w-6 text-blue-600 mr-2" />
            <h3 className="text-xl font-semibold">Database Connections</h3>
          </div>

          <div className="space-y-3">
            {dataSources.map((source) => (
              <div
                key={source.id}
                className="bg-white rounded-lg p-4 border shadow-sm"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">{source.name}</h4>
                    <p className="text-sm text-gray-600">{source.description}</p>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded ${
                    source.status === 'connected'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {source.status}
                  </span>
                </div>

                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-gray-500">{source.type}</span>
                  <button
                    onClick={() => handleFetch(source.id)}
                    disabled={processing && selectedSource === source.id}
                    className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 disabled:opacity-50 flex items-center"
                  >
                    {processing && selectedSource === source.id ? (
                      <>
                        <Loader2 className="h-3 w-3 animate-spin mr-1" />
                        Fetching...
                      </>
                    ) : (
                      <>
                        <Search className="h-3 w-3 mr-1" />
                        Fetch Data
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border rounded-lg p-6 bg-white">
        <h3 className="text-xl font-semibold mb-4">Extraction & Normalization Pipeline</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <PipelineStep
            title="Text Extraction"
            description="OCR, parsing, and text extraction from sources"
            status="active"
          />
          <PipelineStep
            title="Named Entity Recognition"
            description="Extract herbs, compounds, diseases, and dosages"
            status="active"
          />
          <PipelineStep
            title="Ontology Mapping"
            description="Map Ayurvedic terms to modern taxonomy"
            status="ready"
          />
        </div>

        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start">
            <AlertCircle className="h-5 w-5 text-blue-600 mr-2 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-900">Processing Statistics</p>
              <p className="text-sm text-blue-700 mt-1">
                Extracted 1,247 herbs • 8,934 phytochemicals • 3,421 disease associations
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PipelineStep({ title, description, status }: any) {
  return (
    <div className="border rounded-lg p-4 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="flex items-center mb-2">
        {status === 'active' ? (
          <Loader2 className="h-5 w-5 text-green-600 animate-spin mr-2" />
        ) : (
          <Check className="h-5 w-5 text-gray-400 mr-2" />
        )}
        <h4 className="font-semibold text-gray-900">{title}</h4>
      </div>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  )
}
