import React from 'react'
import { AlertTriangle, CheckCircle, X, Clock } from 'lucide-react'
import { useDeployment } from '../context/DeploymentContext'

const AlertsPanel = () => {
  const { alerts, resolveAlert } = useDeployment()
  const unresolvedAlerts = alerts.filter(alert => !alert.resolved)

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'text-danger'
      case 'medium':
        return 'text-warning'
      case 'low':
        return 'text-accent'
      default:
        return 'text-gray-400'
    }
  }

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
        return <AlertTriangle className="h-4 w-4" />
      case 'medium':
        return <Clock className="h-4 w-4" />
      case 'low':
        return <CheckCircle className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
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

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-white">Active Alerts</h2>
        <span className="text-sm text-gray-400">{unresolvedAlerts.length} active</span>
      </div>

      {unresolvedAlerts.length === 0 ? (
        <div className="text-center py-8">
          <CheckCircle className="h-12 w-12 text-success mx-auto mb-3" />
          <p className="text-gray-400">No active alerts</p>
          <p className="text-sm text-gray-500">All deployments are running smoothly</p>
        </div>
      ) : (
        <div className="space-y-3">
          {unresolvedAlerts.slice(0, 5).map((alert) => (
            <div
              key={alert.alertId}
              className="p-3 rounded-lg bg-gray-800/50 border border-gray-700 hover:border-gray-600 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-2 flex-1">
                  <div className={getSeverityColor(alert.severity)}>
                    {getSeverityIcon(alert.severity)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-white font-medium mb-1">
                      {alert.message}
                    </p>
                    <div className="flex items-center space-x-2 text-xs text-gray-400">
                      <span className={`uppercase font-semibold ${getSeverityColor(alert.severity)}`}>
                        {alert.severity}
                      </span>
                      <span>•</span>
                      <span>{formatTimeAgo(alert.timestamp)}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => resolveAlert(alert.alertId)}
                  className="p-1 text-gray-400 hover:text-white rounded transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AlertsPanel