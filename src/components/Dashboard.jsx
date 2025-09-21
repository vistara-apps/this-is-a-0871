import React from 'react'
import ProjectOverview from './ProjectOverview'
import DeploymentHistory from './DeploymentHistory'
import AlertsPanel from './AlertsPanel'
import PerformanceChart from './PerformanceChart'
import { useDeployment } from '../context/DeploymentContext'

const Dashboard = () => {
  const { projects, deployments, alerts } = useDeployment()

  const stats = [
    {
      name: 'Total Projects',
      value: projects.length,
      change: '+2 this month',
      changeType: 'positive'
    },
    {
      name: 'Successful Deployments',
      value: deployments.filter(d => d.status === 'success').length,
      change: '98.5% success rate',
      changeType: 'positive'
    },
    {
      name: 'Active Alerts',
      value: alerts.filter(a => !a.resolved).length,
      change: '-2 from yesterday',
      changeType: 'positive'
    },
    {
      name: 'Avg Recovery Time',
      value: '4.2min',
      change: '-12% improvement',
      changeType: 'positive'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.name} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">{stat.name}</p>
                <p className="text-2xl font-semibold text-white mt-1">{stat.value}</p>
              </div>
            </div>
            <div className="mt-4">
              <span className={`text-xs ${
                stat.changeType === 'positive' ? 'text-success' : 'text-danger'
              }`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Projects and Performance */}
        <div className="lg:col-span-2 space-y-6">
          <ProjectOverview />
          <PerformanceChart />
        </div>

        {/* Right Column - Alerts and Recent Deployments */}
        <div className="space-y-6">
          <AlertsPanel />
          <DeploymentHistory />
        </div>
      </div>
    </div>
  )
}

export default Dashboard