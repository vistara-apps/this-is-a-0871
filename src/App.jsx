import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import ProjectSetup from './components/ProjectSetup'
import { DeploymentProvider } from './context/DeploymentContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [hasProjects, setHasProjects] = useState(false)

  return (
    <DeploymentProvider>
      <AppShell 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        hasProjects={hasProjects}
      >
        {!hasProjects && currentView === 'dashboard' ? (
          <ProjectSetup onProjectAdded={() => setHasProjects(true)} />
        ) : (
          <Dashboard />
        )}
      </AppShell>
    </DeploymentProvider>
  )
}

export default App