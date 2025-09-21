import React from 'react'
import { 
  Shield, 
  BarChart3, 
  AlertTriangle, 
  Settings, 
  Home,
  Bell,
  User
} from 'lucide-react'

const AppShell = ({ children, currentView, setCurrentView, hasProjects }) => {
  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: Home, current: currentView === 'dashboard' },
    { id: 'projects', name: 'Projects', icon: Shield, current: currentView === 'projects' },
    { id: 'analytics', name: 'Analytics', icon: BarChart3, current: currentView === 'analytics' },
    { id: 'alerts', name: 'Alerts', icon: AlertTriangle, current: currentView === 'alerts' },
    { id: 'settings', name: 'Settings', icon: Settings, current: currentView === 'settings' },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-gray-700">
        <div className="flex h-16 items-center px-6 border-b border-gray-700">
          <Shield className="h-8 w-8 text-accent mr-3" />
          <span className="text-xl font-bold text-white">DeployGuard</span>
        </div>

        <nav className="mt-6 px-3">
          <ul className="space-y-1">
            {navigation.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentView(item.id)}
                  className={`
                    w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200
                    ${item.current 
                      ? 'bg-primary text-white shadow-lg' 
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    }
                  `}
                >
                  <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Status indicator */}
        <div className="absolute bottom-4 left-3 right-3">
          <div className="card p-3">
            <div className="flex items-center">
              <div className="h-2 w-2 bg-success rounded-full mr-2 animate-pulse"></div>
              <span className="text-xs text-gray-400">
                {hasProjects ? 'Monitoring Active' : 'Setup Required'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="pl-64">
        {/* Top header */}
        <header className="bg-surface border-b border-gray-700 h-16 flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold text-white capitalize">
            {currentView}
          </h1>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-white rounded-md hover:bg-gray-800 transition-colors">
              <Bell className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-white rounded-md hover:bg-gray-800 transition-colors">
              <User className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppShell