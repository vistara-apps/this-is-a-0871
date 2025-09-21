import React, { useState } from 'react'
import { Github, GitBranch, Plus } from 'lucide-react'
import { useDeployment } from '../context/DeploymentContext'

const ProjectSetup = ({ onProjectAdded }) => {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    repositoryUrl: '',
    platform: 'vercel'
  })
  const { addProject } = useDeployment()

  const handleSubmit = (e) => {
    e.preventDefault()
    addProject(formData)
    onProjectAdded()
    setShowForm(false)
    setFormData({ name: '', repositoryUrl: '', platform: 'vercel' })
  }

  if (showForm) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card p-8">
          <h2 className="text-2xl font-semibold mb-6 text-white">Add New Project</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Project Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="My Awesome App"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Repository URL
              </label>
              <input
                type="url"
                value={formData.repositoryUrl}
                onChange={(e) => setFormData(prev => ({ ...prev, repositoryUrl: e.target.value }))}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="https://github.com/username/repo"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Deployment Platform
              </label>
              <select
                value={formData.platform}
                onChange={(e) => setFormData(prev => ({ ...prev, platform: e.target.value }))}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="vercel">Vercel</option>
                <option value="netlify">Netlify</option>
                <option value="aws">AWS</option>
                <option value="azure">Azure</option>
                <option value="gcp">Google Cloud</option>
              </select>
            </div>

            <div className="flex space-x-4">
              <button
                type="submit"
                className="btn-primary flex-1"
              >
                Add Project
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border border-gray-600 text-gray-300 rounded-md hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto text-center">
      <div className="mb-8">
        <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
          <Github className="h-12 w-12 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-4">
          Welcome to DeployGuard
        </h1>
        <p className="text-xl text-gray-400 mb-8">
          Let's get started by connecting your first project
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6 text-center">
          <GitBranch className="h-8 w-8 text-accent mx-auto mb-3" />
          <h3 className="text-lg font-medium text-white mb-2">Connect Repository</h3>
          <p className="text-gray-400 text-sm">
            Link your Git repository to start monitoring deployments
          </p>
        </div>
        
        <div className="card p-6 text-center">
          <Plus className="h-8 w-8 text-success mx-auto mb-3" />
          <h3 className="text-lg font-medium text-white mb-2">Configure Monitoring</h3>
          <p className="text-gray-400 text-sm">
            Set up performance thresholds and alert preferences
          </p>
        </div>
        
        <div className="card p-6 text-center">
          <Github className="h-8 w-8 text-warning mx-auto mb-3" />
          <h3 className="text-lg font-medium text-white mb-2">Deploy with Confidence</h3>
          <p className="text-gray-400 text-sm">
            Get instant alerts and one-click rollbacks for failed deployments
          </p>
        </div>
      </div>

      <button
        onClick={() => setShowForm(true)}
        className="btn-primary px-8 py-3 text-lg"
      >
        Add Your First Project
      </button>
    </div>
  )
}

export default ProjectSetup