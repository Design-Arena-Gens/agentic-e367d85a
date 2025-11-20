'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { Database, Leaf, Target, Beaker } from 'lucide-react'

const herbsData = [
  { name: 'Curcuma longa', compounds: 234, targets: 89 },
  { name: 'Withania somnifera', compounds: 156, targets: 67 },
  { name: 'Bacopa monnieri', compounds: 98, targets: 45 },
  { name: 'Centella asiatica', compounds: 87, targets: 38 },
  { name: 'Ocimum sanctum', compounds: 124, targets: 52 },
]

const diseaseData = [
  { name: 'Cancer', value: 234 },
  { name: 'Diabetes', value: 189 },
  { name: 'Inflammation', value: 312 },
  { name: 'Neurological', value: 156 },
  { name: 'Cardiovascular', value: 98 },
]

const discoveryTimeline = [
  { month: 'Jan', compounds: 45, validated: 12 },
  { month: 'Feb', compounds: 67, validated: 18 },
  { month: 'Mar', compounds: 89, validated: 24 },
  { month: 'Apr', compounds: 123, validated: 35 },
  { month: 'May', compounds: 156, validated: 48 },
  { month: 'Jun', compounds: 198, validated: 61 },
]

const COLORS = ['#22c55e', '#16a34a', '#15803d', '#166534', '#14532d']

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Total Herbs"
          value="1,247"
          icon={<Leaf className="h-8 w-8" />}
          color="bg-green-500"
        />
        <StatCard
          title="Phytochemicals"
          value="8,934"
          icon={<Beaker className="h-8 w-8" />}
          color="bg-emerald-500"
        />
        <StatCard
          title="Molecular Targets"
          value="3,421"
          icon={<Target className="h-8 w-8" />}
          color="bg-teal-500"
        />
        <StatCard
          title="Compounds Analyzed"
          value="15,678"
          icon={<Database className="h-8 w-8" />}
          color="bg-cyan-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Top Herbs by Compound Count</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={herbsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} fontSize={12} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="compounds" fill="#22c55e" />
              <Bar dataKey="targets" fill="#16a34a" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Disease Association Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={diseaseData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {diseaseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Discovery Timeline</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={discoveryTimeline}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="compounds" stroke="#22c55e" strokeWidth={2} />
            <Line type="monotone" dataKey="validated" stroke="#16a34a" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Recent Discoveries</h3>
          <div className="space-y-3">
            <DiscoveryItem
              compound="Curcumin"
              herb="Curcuma longa"
              target="COX-2"
              score={0.94}
            />
            <DiscoveryItem
              compound="Withanolide A"
              herb="Withania somnifera"
              target="GABA-A receptor"
              score={0.89}
            />
            <DiscoveryItem
              compound="Bacoside A"
              herb="Bacopa monnieri"
              target="Acetylcholinesterase"
              score={0.87}
            />
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Data Sources Status</h3>
          <div className="space-y-3">
            <DataSourceItem name="PubChem" status="Active" count="45,234" />
            <DataSourceItem name="ChEMBL" status="Active" count="23,456" />
            <DataSourceItem name="IMPPAT" status="Active" count="12,789" />
            <DataSourceItem name="PubMed" status="Syncing" count="89,012" />
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, icon, color }: any) {
  return (
    <div className="bg-white border rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`${color} text-white p-3 rounded-lg`}>
          {icon}
        </div>
      </div>
    </div>
  )
}

function DiscoveryItem({ compound, herb, target, score }: any) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-green-100">
      <div className="flex justify-between items-start mb-2">
        <div>
          <p className="font-semibold text-gray-900">{compound}</p>
          <p className="text-sm text-gray-600 italic">{herb}</p>
        </div>
        <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
          {(score * 100).toFixed(0)}%
        </span>
      </div>
      <p className="text-sm text-gray-700">Target: <span className="font-medium">{target}</span></p>
    </div>
  )
}

function DataSourceItem({ name, status, count }: any) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-blue-100">
      <div className="flex justify-between items-center">
        <div>
          <p className="font-semibold text-gray-900">{name}</p>
          <p className="text-sm text-gray-600">{count} entries</p>
        </div>
        <span className={`text-xs font-medium px-2.5 py-0.5 rounded ${
          status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
        }`}>
          {status}
        </span>
      </div>
    </div>
  )
}
