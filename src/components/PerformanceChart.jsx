import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { useDeployment } from '../context/DeploymentContext'

const PerformanceChart = () => {
  const { metrics } = useDeployment()

  // Process metrics data for chart
  const chartData = metrics
    .filter(m => m.metricName === 'response_time')
    .map(metric => ({
      time: metric.timestamp.getHours() + ':00',
      responseTime: Math.round(metric.value),
      timestamp: metric.timestamp
    }))
    .sort((a, b) => a.timestamp - b.timestamp)
    .slice(-12) // Last 12 hours

  const errorData = metrics
    .filter(m => m.metricName === 'error_rate')
    .map(metric => ({
      time: metric.timestamp.getHours() + ':00',
      errorRate: metric.value.toFixed(1),
      timestamp: metric.timestamp
    }))
    .sort((a, b) => a.timestamp - b.timestamp)
    .slice(-12)

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-gray-600 rounded-lg p-3 shadow-lg">
          <p className="text-white font-medium">{`Time: ${label}`}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.dataKey === 'responseTime' 
                ? `Response Time: ${entry.value}ms`
                : `Error Rate: ${entry.value}%`
              }
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-white">Performance Metrics</h2>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            <span className="text-gray-400">Response Time</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-danger rounded-full"></div>
            <span className="text-gray-400">Error Rate</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Response Time Chart */}
        <div>
          <h3 className="text-sm font-medium text-gray-300 mb-3">Response Time (ms)</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="responseGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(180, 70%, 45%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(180, 70%, 45%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="time" 
                  stroke="#9CA3AF" 
                  fontSize={12}
                />
                <YAxis stroke="#9CA3AF" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="responseTime"
                  stroke="hsl(180, 70%, 45%)"
                  fillOpacity={1}
                  fill="url(#responseGradient)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Error Rate Chart */}
        <div>
          <h3 className="text-sm font-medium text-gray-300 mb-3">Error Rate (%)</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={errorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="time" 
                  stroke="#9CA3AF" 
                  fontSize={12}
                />
                <YAxis stroke="#9CA3AF" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="errorRate"
                  stroke="hsl(0, 80%, 50%)"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(0, 80%, 50%)', strokeWidth: 2, r: 3 }}
                  activeDot={{ r: 5, stroke: 'hsl(0, 80%, 50%)', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-2xl font-semibold text-accent">
            {Math.round(chartData[chartData.length - 1]?.responseTime || 0)}ms
          </p>
          <p className="text-xs text-gray-400">Avg Response Time</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-semibold text-danger">
            {errorData[errorData.length - 1]?.errorRate || 0}%
          </p>
          <p className="text-xs text-gray-400">Current Error Rate</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-semibold text-success">99.8%</p>
          <p className="text-xs text-gray-400">Uptime</p>
        </div>
      </div>
    </div>
  )
}

export default PerformanceChart