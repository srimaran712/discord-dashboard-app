import { useState, useEffect, useCallback } from 'react'
import { getLogs } from '../services/api'
import Navbar from '../components/Navbar'
import StatCard from '../components/StatCard'
import LogsTable from '../components/LogTable'
import CommandRuleCard from '../components/CommandRuleCard'
import { MessageSquare, AlertTriangle, Activity, Clock } from 'lucide-react'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState(null)

  const fetchLogs = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true)
    else setLoading(true)
    setError(null)
    try {
      const data = await getLogs()
      setLogs(data)
      if (isRefresh) toast.success('Logs refreshed')
    } catch (err) {
      setError('Failed to fetch logs. Using sample data if available.')
      toast.error('Could not load logs')
      // If API fails, use empty array (or mock data for demo)
      setLogs([])
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    fetchLogs()
    // Auto-refresh every 30 seconds
    const interval = setInterval(() => fetchLogs(true), 30000)
    return () => clearInterval(interval)
  }, [fetchLogs])

  // Compute stats
  const totalCommands = logs.length
  const reportsCount = logs.filter((log) => log.command === '/report').length
  const statusCount = logs.filter((log) => log.command === '/status').length
  const lastActivity = logs.length > 0 ? logs[logs.length - 1].time : 'N/A'

  return (
    <div className="min-h-screen bg-dark-800">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={MessageSquare}
            title="Total Commands"
            value={totalCommands}
          />
          <StatCard
            icon={AlertTriangle}
            title="Reports Submitted"
            value={reportsCount}
            color="text-red-400"
          />
          <StatCard
            icon={Activity}
            title="Status Checks"
            value={statusCount}
            color="text-green-400"
          />
          <StatCard
            icon={Clock}
            title="Last Activity"
            value={lastActivity}
            color="text-yellow-400"
          />
        </div>

        {/* Error banner */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-800 rounded-lg text-red-200 text-sm">
            {error}
          </div>
        )}

        {/* Logs Table */}
        <div className="mb-8">
          <LogsTable
            logs={logs}
            loading={loading}
            onRefresh={() => fetchLogs(true)}
            refreshing={refreshing}
          />
        </div>

        {/* Command Rules */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Command Rules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CommandRuleCard
              command="/report"
              defaultResponse="Your report has been submitted successfully."
            />
            <CommandRuleCard
              command="/status"
              defaultResponse="The server is currently online."
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
          Discord Bot Dashboard <span className="text-discord">v1.0</span>
        </footer>
      </main>
    </div>
  )
}

export default Dashboard