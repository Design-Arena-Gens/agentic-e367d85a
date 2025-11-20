'use client'

import { useState } from 'react'
import { Leaf, Database, Brain, FileText, Target, Dna, FlaskConical, Search, Upload, TrendingUp } from 'lucide-react'
import DataIngestion from './components/DataIngestion'
import KnowledgeGraph from './components/KnowledgeGraph'
import PredictionEngine from './components/PredictionEngine'
import ReportGenerator from './components/ReportGenerator'
import Dashboard from './components/Dashboard'

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'ingestion', label: 'Data Ingestion', icon: Upload },
    { id: 'knowledge', label: 'Knowledge Graph', icon: Database },
    { id: 'prediction', label: 'Target Prediction', icon: Brain },
    { id: 'report', label: 'Reports', icon: FileText },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <nav className="bg-white shadow-lg border-b-4 border-ayur-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Leaf className="h-8 w-8 text-ayur-600" />
              <span className="ml-2 text-2xl font-bold text-gray-900">
                Ayurvedic Drug Discovery
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <FlaskConical className="h-5 w-5 text-ayur-600" />
              <span className="text-sm text-gray-600">AI-Powered Platform</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Phytochemical Discovery & Target Prediction
          </h1>
          <p className="text-gray-600">
            Extract, analyze, and predict therapeutic compounds from Ayurvedic sources
          </p>
        </div>

        <div className="mb-6 flex space-x-2 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-ayur-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-ayur-50'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        <div className="bg-white rounded-xl shadow-xl p-6">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'ingestion' && <DataIngestion />}
          {activeTab === 'knowledge' && <KnowledgeGraph />}
          {activeTab === 'prediction' && <PredictionEngine />}
          {activeTab === 'report' && <ReportGenerator />}
        </div>
      </div>
    </main>
  )
}
