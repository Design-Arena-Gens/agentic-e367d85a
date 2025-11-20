'use client'

import { useState, useEffect } from 'react'
import { Network, Search, Filter, Download, ZoomIn, ZoomOut } from 'lucide-react'

const sampleNodes = [
  { id: 'herb1', label: 'Curcuma longa', type: 'herb', x: 250, y: 200 },
  { id: 'comp1', label: 'Curcumin', type: 'compound', x: 450, y: 150 },
  { id: 'comp2', label: 'Demethoxycurcumin', type: 'compound', x: 450, y: 250 },
  { id: 'target1', label: 'COX-2', type: 'target', x: 650, y: 120 },
  { id: 'target2', label: 'NF-κB', type: 'target', x: 650, y: 200 },
  { id: 'target3', label: 'TNF-α', type: 'target', x: 650, y: 280 },
  { id: 'disease1', label: 'Inflammation', type: 'disease', x: 850, y: 150 },
  { id: 'disease2', label: 'Cancer', type: 'disease', x: 850, y: 250 },
]

const sampleEdges = [
  { from: 'herb1', to: 'comp1', label: 'contains' },
  { from: 'herb1', to: 'comp2', label: 'contains' },
  { from: 'comp1', to: 'target1', label: 'inhibits' },
  { from: 'comp1', to: 'target2', label: 'inhibits' },
  { from: 'comp2', to: 'target2', label: 'inhibits' },
  { from: 'comp2', to: 'target3', label: 'inhibits' },
  { from: 'target1', to: 'disease1', label: 'associated' },
  { from: 'target2', to: 'disease1', label: 'associated' },
  { from: 'target2', to: 'disease2', label: 'associated' },
  { from: 'target3', to: 'disease1', label: 'associated' },
]

export default function KnowledgeGraph() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedNode, setSelectedNode] = useState<any>(null)
  const [zoom, setZoom] = useState(1)

  const nodeColors: any = {
    herb: '#22c55e',
    compound: '#3b82f6',
    target: '#f59e0b',
    disease: '#ef4444',
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Knowledge Graph Explorer</h2>
        <p className="text-gray-600">
          Navigate relationships between herbs, phytochemicals, molecular targets, and diseases
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 border rounded-lg p-6 bg-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Network className="h-5 w-5 text-gray-600" />
              <h3 className="text-lg font-semibold">Graph Visualization</h3>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setZoom(Math.min(zoom + 0.1, 2))}
                className="p-2 bg-gray-100 rounded hover:bg-gray-200"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                onClick={() => setZoom(Math.max(zoom - 0.1, 0.5))}
                className="p-2 bg-gray-100 rounded hover:bg-gray-200"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <button className="p-2 bg-gray-100 rounded hover:bg-gray-200">
                <Download className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative bg-gray-50 rounded-lg border" style={{ height: '500px', overflow: 'hidden' }}>
            <svg
              width="100%"
              height="100%"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
            >
              {/* Draw edges */}
              {sampleEdges.map((edge, idx) => {
                const fromNode = sampleNodes.find(n => n.id === edge.from)
                const toNode = sampleNodes.find(n => n.id === edge.to)
                if (!fromNode || !toNode) return null

                return (
                  <g key={idx}>
                    <line
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke="#d1d5db"
                      strokeWidth="2"
                    />
                    <text
                      x={(fromNode.x + toNode.x) / 2}
                      y={(fromNode.y + toNode.y) / 2}
                      fontSize="10"
                      fill="#6b7280"
                      textAnchor="middle"
                    >
                      {edge.label}
                    </text>
                  </g>
                )
              })}

              {/* Draw nodes */}
              {sampleNodes.map((node) => (
                <g
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  style={{ cursor: 'pointer' }}
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="30"
                    fill={nodeColors[node.type]}
                    stroke={selectedNode?.id === node.id ? '#000' : '#fff'}
                    strokeWidth={selectedNode?.id === node.id ? '3' : '2'}
                  />
                  <text
                    x={node.x}
                    y={node.y + 45}
                    fontSize="12"
                    fill="#374151"
                    textAnchor="middle"
                    fontWeight="500"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="mt-4 flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full bg-green-500 mr-2"></div>
              <span className="text-sm text-gray-600">Herbs</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full bg-blue-500 mr-2"></div>
              <span className="text-sm text-gray-600">Compounds</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full bg-amber-500 mr-2"></div>
              <span className="text-sm text-gray-600">Targets</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full bg-red-500 mr-2"></div>
              <span className="text-sm text-gray-600">Diseases</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="border rounded-lg p-4 bg-white">
            <div className="flex items-center mb-4">
              <Search className="h-5 w-5 text-gray-600 mr-2" />
              <h3 className="text-lg font-semibold">Search</h3>
            </div>
            <input
              type="text"
              placeholder="Search herbs, compounds, targets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-ayur-500 focus:border-transparent"
            />
          </div>

          <div className="border rounded-lg p-4 bg-white">
            <div className="flex items-center mb-4">
              <Filter className="h-5 w-5 text-gray-600 mr-2" />
              <h3 className="text-lg font-semibold">Filters</h3>
            </div>
            <div className="space-y-3">
              <FilterOption label="Herbs" count={1247} enabled />
              <FilterOption label="Compounds" count={8934} enabled />
              <FilterOption label="Targets" count={3421} enabled />
              <FilterOption label="Diseases" count={892} enabled />
            </div>
          </div>

          {selectedNode && (
            <div className="border rounded-lg p-4 bg-gradient-to-br from-green-50 to-emerald-50">
              <h3 className="text-lg font-semibold mb-3">Node Details</h3>
              <div className="space-y-2">
                <div>
                  <span className="text-sm font-medium text-gray-600">Name:</span>
                  <p className="text-sm text-gray-900">{selectedNode.label}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-600">Type:</span>
                  <p className="text-sm text-gray-900 capitalize">{selectedNode.type}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-600">Connections:</span>
                  <p className="text-sm text-gray-900">
                    {sampleEdges.filter(e => e.from === selectedNode.id || e.to === selectedNode.id).length}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="border rounded-lg p-4 bg-white">
            <h3 className="text-lg font-semibold mb-3">Graph Statistics</h3>
            <div className="space-y-2">
              <StatItem label="Total Nodes" value="15,234" />
              <StatItem label="Total Edges" value="45,678" />
              <StatItem label="Avg. Connections" value="6.2" />
              <StatItem label="Clusters" value="342" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded-lg p-6 bg-white">
          <h3 className="text-lg font-semibold mb-4">Top Connected Herbs</h3>
          <div className="space-y-3">
            <ConnectionItem name="Curcuma longa" connections={234} type="herb" />
            <ConnectionItem name="Withania somnifera" connections={189} type="herb" />
            <ConnectionItem name="Bacopa monnieri" connections={156} type="herb" />
            <ConnectionItem name="Centella asiatica" connections={134} type="herb" />
          </div>
        </div>

        <div className="border rounded-lg p-6 bg-white">
          <h3 className="text-lg font-semibold mb-4">Top Molecular Targets</h3>
          <div className="space-y-3">
            <ConnectionItem name="COX-2" connections={312} type="target" />
            <ConnectionItem name="TNF-α" connections={289} type="target" />
            <ConnectionItem name="NF-κB" connections={267} type="target" />
            <ConnectionItem name="mTOR" connections={234} type="target" />
          </div>
        </div>
      </div>
    </div>
  )
}

function FilterOption({ label, count, enabled }: any) {
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <div className="flex items-center">
        <input type="checkbox" checked={enabled} className="mr-2" readOnly />
        <span className="text-sm text-gray-700">{label}</span>
      </div>
      <span className="text-xs text-gray-500">{count}</span>
    </label>
  )
}

function StatItem({ label, value }: any) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-gray-600">{label}</span>
      <span className="text-sm font-semibold text-gray-900">{value}</span>
    </div>
  )
}

function ConnectionItem({ name, connections, type }: any) {
  const colors: any = {
    herb: 'bg-green-100 text-green-800',
    target: 'bg-amber-100 text-amber-800',
  }

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
      <span className="text-sm font-medium text-gray-900">{name}</span>
      <span className={`text-xs px-2 py-1 rounded ${colors[type]}`}>
        {connections} connections
      </span>
    </div>
  )
}
