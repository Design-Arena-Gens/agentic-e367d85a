'use client'

import { useState } from 'react'
import { FileText, Download, Send, Printer, CheckCircle, AlertCircle, Beaker } from 'lucide-react'

const sampleReport = {
  title: 'Curcumin: Target Prediction & Drug Discovery Report',
  date: new Date().toLocaleDateString(),
  compound: {
    name: 'Curcumin',
    source: 'Curcuma longa (Turmeric)',
    smiles: 'C1=CC(=C(C=C1/C=C/C(=O)CC(=O)/C=C/C2=CC(=C(C=C2)O)OC)O)OC',
    molecularWeight: '368.38 g/mol',
    logP: '3.2',
  },
  targets: [
    { name: 'COX-2', score: 0.94, mechanism: 'Inhibitor', evidence: 'High' },
    { name: 'NF-κB', score: 0.89, mechanism: 'Inhibitor', evidence: 'High' },
    { name: 'TNF-α', score: 0.82, mechanism: 'Suppressor', evidence: 'Medium' },
  ],
  diseases: [
    { name: 'Inflammation', score: 0.91, pathway: 'COX-2/NF-κB' },
    { name: 'Cancer', score: 0.85, pathway: 'Apoptosis' },
    { name: "Alzheimer's Disease", score: 0.78, pathway: 'Neuroprotection' },
  ],
  ayurvedicContext: {
    rasaPanchak: 'Katu (Pungent), Tikta (Bitter)',
    guna: 'Ruksha (Dry), Laghu (Light)',
    virya: 'Ushna (Hot)',
    vipaka: 'Katu (Pungent)',
    dosha: 'Balances Kapha and Vata',
  },
}

export default function ReportGenerator() {
  const [selectedFormat, setSelectedFormat] = useState('pdf')
  const [generating, setGenerating] = useState(false)

  const handleGenerate = () => {
    setGenerating(true)
    setTimeout(() => {
      setGenerating(false)
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Report Generator</h2>
        <p className="text-gray-600">
          Generate comprehensive reports with target predictions and experimental recommendations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="border rounded-lg bg-white shadow-lg">
            <div className="bg-gradient-to-r from-ayur-600 to-emerald-600 text-white p-6 rounded-t-lg">
              <h1 className="text-2xl font-bold mb-2">{sampleReport.title}</h1>
              <p className="text-sm opacity-90">Generated on {sampleReport.date}</p>
            </div>

            <div className="p-6 space-y-6">
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Beaker className="h-5 w-5 mr-2 text-ayur-600" />
                  Compound Information
                </h2>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg">
                  <div className="grid grid-cols-2 gap-4">
                    <InfoItem label="Name" value={sampleReport.compound.name} />
                    <InfoItem label="Source" value={sampleReport.compound.source} />
                    <InfoItem label="Molecular Weight" value={sampleReport.compound.molecularWeight} />
                    <InfoItem label="LogP" value={sampleReport.compound.logP} />
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-medium text-gray-600 mb-1">SMILES:</p>
                    <code className="text-xs bg-white p-2 rounded border block break-all">
                      {sampleReport.compound.smiles}
                    </code>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Predicted Molecular Targets</h2>
                <div className="space-y-3">
                  {sampleReport.targets.map((target, idx) => (
                    <div key={idx} className="border rounded-lg p-4 bg-amber-50">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-lg">{target.name}</h3>
                        <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                          {(target.score * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <p><span className="font-medium">Mechanism:</span> {target.mechanism}</p>
                        <p><span className="font-medium">Evidence:</span> {target.evidence}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Disease Associations</h2>
                <div className="space-y-3">
                  {sampleReport.diseases.map((disease, idx) => (
                    <div key={idx} className="border rounded-lg p-4 bg-red-50">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-lg">{disease.name}</h3>
                        <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                          {(disease.score * 100).toFixed(0)}%
                        </span>
                      </div>
                      <p className="text-sm"><span className="font-medium">Pathway:</span> {disease.pathway}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Ayurvedic Context</h2>
                <div className="bg-gradient-to-br from-yellow-50 to-amber-50 p-4 rounded-lg">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <InfoItem label="Rasa" value={sampleReport.ayurvedicContext.rasaPanchak} />
                    <InfoItem label="Guna" value={sampleReport.ayurvedicContext.guna} />
                    <InfoItem label="Virya" value={sampleReport.ayurvedicContext.virya} />
                    <InfoItem label="Vipaka" value={sampleReport.ayurvedicContext.vipaka} />
                  </div>
                  <div className="mt-3">
                    <p className="text-sm"><span className="font-medium">Dosha Effect:</span> {sampleReport.ayurvedicContext.dosha}</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Experimental Next Steps</h2>
                <div className="space-y-3">
                  <NextStep
                    priority="High"
                    step="In vitro COX-2 inhibition assay"
                    description="Validate predicted COX-2 inhibitory activity using enzyme assay"
                  />
                  <NextStep
                    priority="High"
                    step="NF-κB reporter assay"
                    description="Assess NF-κB pathway modulation in cell culture"
                  />
                  <NextStep
                    priority="Medium"
                    step="Anti-inflammatory screening"
                    description="Test in LPS-induced inflammation model"
                  />
                  <NextStep
                    priority="Medium"
                    step="Molecular docking validation"
                    description="Perform detailed docking studies with top targets"
                  />
                  <NextStep
                    priority="Low"
                    step="ADME profiling"
                    description="Evaluate pharmacokinetic properties"
                  />
                </div>
              </section>

              <section className="border-t pt-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">References</h2>
                <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
                  <li>ChEMBL Database - Bioactivity data for curcumin analogs</li>
                  <li>PubMed - Curcumin anti-inflammatory mechanisms (2023)</li>
                  <li>IMPPAT - Traditional use of Curcuma longa in Ayurveda</li>
                  <li>BindingDB - Protein-ligand binding affinity database</li>
                </ol>
              </section>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="border rounded-lg p-6 bg-white">
            <h3 className="text-lg font-semibold mb-4">Export Options</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
                <select
                  value={selectedFormat}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-ayur-500"
                >
                  <option value="pdf">PDF Report</option>
                  <option value="docx">Word Document</option>
                  <option value="html">HTML Page</option>
                  <option value="json">JSON Data</option>
                </select>
              </div>

              <button
                onClick={handleGenerate}
                disabled={generating}
                className="w-full bg-ayur-600 text-white px-4 py-3 rounded-lg hover:bg-ayur-700 disabled:opacity-50 flex items-center justify-center"
              >
                {generating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Download className="h-5 w-5 mr-2" />
                    Generate Report
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button className="border px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center justify-center text-sm">
                  <Printer className="h-4 w-4 mr-1" />
                  Print
                </button>
                <button className="border px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center justify-center text-sm">
                  <Send className="h-4 w-4 mr-1" />
                  Share
                </button>
              </div>
            </div>
          </div>

          <div className="border rounded-lg p-6 bg-gradient-to-br from-blue-50 to-cyan-50">
            <h3 className="text-lg font-semibold mb-4">Report Templates</h3>
            <div className="space-y-2">
              <TemplateOption name="Full Analysis" active />
              <TemplateOption name="Executive Summary" />
              <TemplateOption name="Technical Report" />
              <TemplateOption name="Experimental Protocol" />
            </div>
          </div>

          <div className="border rounded-lg p-6 bg-white">
            <h3 className="text-lg font-semibold mb-4">Recent Reports</h3>
            <div className="space-y-2">
              <ReportItem name="Curcumin Analysis" date="2024-01-15" />
              <ReportItem name="Withanolide Study" date="2024-01-14" />
              <ReportItem name="Bacoside Report" date="2024-01-13" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoItem({ label, value }: any) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-600 mb-1">{label}</p>
      <p className="text-sm text-gray-900 font-medium">{value}</p>
    </div>
  )
}

function NextStep({ priority, step, description }: any) {
  const priorityColors: any = {
    High: 'bg-red-100 text-red-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Low: 'bg-green-100 text-green-800',
  }

  return (
    <div className="border rounded-lg p-4 bg-gray-50">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center">
          <CheckCircle className="h-5 w-5 text-gray-400 mr-2" />
          <h4 className="font-semibold text-gray-900">{step}</h4>
        </div>
        <span className={`text-xs px-2 py-1 rounded font-medium ${priorityColors[priority]}`}>
          {priority}
        </span>
      </div>
      <p className="text-sm text-gray-600 ml-7">{description}</p>
    </div>
  )
}

function TemplateOption({ name, active }: any) {
  return (
    <button
      className={`w-full text-left px-4 py-2 rounded-lg text-sm ${
        active ? 'bg-blue-600 text-white' : 'bg-white border hover:bg-blue-50'
      }`}
    >
      {name}
    </button>
  )
}

function ReportItem({ name, date }: any) {
  return (
    <div className="flex items-center justify-between p-2 bg-gray-50 rounded hover:bg-gray-100 cursor-pointer">
      <div className="flex items-center">
        <FileText className="h-4 w-4 text-gray-600 mr-2" />
        <span className="text-sm text-gray-900">{name}</span>
      </div>
      <span className="text-xs text-gray-500">{date}</span>
    </div>
  )
}
