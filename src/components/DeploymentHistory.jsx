import React from 'react'
import { RotateCcw, ExternalLink, GitCommit } from 'lucide-react'
import { useDeployment } from '../context/DeploymentContext'

const DeploymentHistory = () => {
  const { deployments, rollbackDeployment } = useDeployment()

  const getStatusClass = (status) => {
    switch (status) {
      case 'success':
        return 'status-success'
      case 'failed':
        return 'status-failed'
      case 'deploying':
        return 'status-deploying'
      case 'rolled-back':
        return 'status-rolled-back'
      default:
        return 'status-failed'
    }
  }

  const formatTimeAgo = (timestamp) => {
    const now = new Date()
    const diff = now - timestamp
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    
    if (hours > 0) {
      return `${hours}h ago`
    }
    return `${minutes}m ago`
  }

  const handleRollback = (deploymentId) => {
    if (window.confirm('Are you sure you want to rollback this deployment?')) {
      rollbackDeployment(deploymentId)
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-white">Recent Deployments</h2>
        <ExternalLink className="h-4 w-4 text-gray-400" />
      </div>

      <div className="space-y-4">
        {deployments.slice(0, 5).map((deployment) => (
          <div key={deployment.deploymentId} className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <GitCommit className="h-4 w-4 text-gray-400" />
                <span className="text-sm font-medium text-white">
                  {deployment.version}
                </span>
                <span className={`status-badge ${getStatusClass(deployment.status)}`}>
                  {deployment.status}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-gray-400">
                <span>{deployment.commit}</span>
                <span>•</span>
                <span>{formatTimeAgo(deployment.timestamp)}</span>
              </div>
            </div>

            {deployment.status === 'failed' && deployment.rollbackStatus === 'available' && (
              <button
                onClick={() => handleRollback(deployment.deploymentId)}
                className="btn-danger text-xs px-2 py-1 ml-3 flex items-center space-x-1"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Rollback</span>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default DeploymentHistory