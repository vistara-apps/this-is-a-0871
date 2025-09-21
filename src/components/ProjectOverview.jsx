import React from 'react'
import { Shield, AlertTriangle, CheckCircle } from 'lucide-react'
import { useDeployment } from '../context/DeploymentContext'

const ProjectOverview = () => {
  const { projects } = useDeployment()

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="h-5 w-5 text-success" />
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-warning" />
      default:
        return <Shield className="h-5 w-5 text-gray-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy':
        return 'border-success bg-success/10'
      case 'warning':
        return 'border-warning bg-warning/10'
      default:
        return 'border-gray-600 bg-gray-800/50'
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-white">Project Overview</h2>
        <span className="text-sm text-gray-400">{projects.length} projects</span>
      </div>

      <div className="space-y-3">
        {projects.map((project) => (
          <div
            key={project.projectId}
            className={`p-4 rounded-lg border transition-all duration-200 hover:scale-[1.02] ${getStatusColor(project.status)}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {getStatusIcon(project.status)}
                <div>
                  <h3 className="font-medium text-white">{project.name}</h3>
                  <p className="text-sm text-gray-400">{project.repositoryUrl}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`status-badge ${
                  project.status === 'healthy' ? 'status-success' :
                  project.status === 'warning' ? 'bg-warning/20 text-warning border-warning/30' :
                  'status-failed'
                }`}>
                  {project.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProjectOverview