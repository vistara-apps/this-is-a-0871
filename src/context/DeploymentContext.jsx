import React, { createContext, useContext, useState, useEffect } from 'react'

const DeploymentContext = createContext()

export const useDeployment = () => {
  const context = useContext(DeploymentContext)
  if (!context) {
    throw new Error('useDeployment must be used within a DeploymentProvider')
  }
  return context
}

export const DeploymentProvider = ({ children }) => {
  const [projects, setProjects] = useState([])
  const [deployments, setDeployments] = useState([])
  const [alerts, setAlerts] = useState([])
  const [metrics, setMetrics] = useState([])

  // Initialize with mock data
  useEffect(() => {
    const mockProjects = [
      {
        projectId: '1',
        name: 'Frontend App',
        repositoryUrl: 'https://github.com/team/frontend-app',
        monitoringEnabled: true,
        status: 'healthy'
      },
      {
        projectId: '2',
        name: 'API Service',
        repositoryUrl: 'https://github.com/team/api-service',
        monitoringEnabled: true,
        status: 'warning'
      }
    ]

    const mockDeployments = [
      {
        deploymentId: '1',
        projectId: '1',
        version: 'v2.1.4',
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        status: 'success',
        imageUrl: 'frontend-app:v2.1.4',
        rollbackStatus: null,
        commit: '4f8a2b1',
        branch: 'main'
      },
      {
        deploymentId: '2',
        projectId: '1',
        version: 'v2.1.3',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        status: 'failed',
        imageUrl: 'frontend-app:v2.1.3',
        rollbackStatus: 'available',
        commit: '3e7d9c8',
        branch: 'main'
      },
      {
        deploymentId: '3',
        projectId: '2',
        version: 'v1.8.2',
        timestamp: new Date(Date.now() - 1000 * 60 * 15),
        status: 'deploying',
        imageUrl: 'api-service:v1.8.2',
        rollbackStatus: null,
        commit: '9a5f3e2',
        branch: 'main'
      }
    ]

    const mockAlerts = [
      {
        alertId: '1',
        deploymentId: '2',
        type: 'deployment_failed',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        message: 'Deployment failed: Build process exited with code 1',
        resolved: false,
        severity: 'high'
      },
      {
        alertId: '2',
        deploymentId: '3',
        type: 'performance_degradation',
        timestamp: new Date(Date.now() - 1000 * 60 * 10),
        message: 'Response time increased by 45% compared to baseline',
        resolved: false,
        severity: 'medium'
      }
    ]

    setProjects(mockProjects)
    setDeployments(mockDeployments)
    setAlerts(mockAlerts)

    // Generate mock metrics
    const generateMetrics = () => {
      const baseMetrics = []
      const now = Date.now()
      
      for (let i = 23; i >= 0; i--) {
        const timestamp = new Date(now - i * 60 * 60 * 1000)
        baseMetrics.push({
          metricId: `${i}-response`,
          deploymentId: '1',
          metricName: 'response_time',
          value: Math.random() * 200 + 150,
          timestamp
        })
        baseMetrics.push({
          metricId: `${i}-error`,
          deploymentId: '1',
          metricName: 'error_rate',
          value: Math.random() * 2 + 0.5,
          timestamp
        })
      }
      
      return baseMetrics
    }

    setMetrics(generateMetrics())
  }, [])

  const addProject = (project) => {
    const newProject = {
      ...project,
      projectId: Date.now().toString(),
      monitoringEnabled: true,
      status: 'healthy'
    }
    setProjects(prev => [...prev, newProject])
  }

  const rollbackDeployment = (deploymentId) => {
    setDeployments(prev => 
      prev.map(deployment => 
        deployment.deploymentId === deploymentId
          ? { ...deployment, status: 'rolled-back', rollbackStatus: 'completed' }
          : deployment
      )
    )

    // Add success alert
    const alert = {
      alertId: Date.now().toString(),
      deploymentId,
      type: 'rollback_success',
      timestamp: new Date(),
      message: 'Deployment successfully rolled back to previous stable version',
      resolved: true,
      severity: 'low'
    }
    setAlerts(prev => [alert, ...prev])
  }

  const resolveAlert = (alertId) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.alertId === alertId
          ? { ...alert, resolved: true }
          : alert
      )
    )
  }

  const value = {
    projects,
    deployments,
    alerts,
    metrics,
    addProject,
    rollbackDeployment,
    resolveAlert
  }

  return (
    <DeploymentContext.Provider value={value}>
      {children}
    </DeploymentContext.Provider>
  )
}