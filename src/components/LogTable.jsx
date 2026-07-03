import { useState } from 'react'
import Spinner from './Spinner'
import { Search, RefreshCw } from 'lucide-react'

const LogsTable = ({ logs, loading, onRefresh, refreshing }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredLogs = logs.filter(
    (log) =>
      log.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.command.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.input.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getBadgeClass = (command) => {
    switch (command) {
      case '/report':
        return 'bg-discord text-white'
      case '/status':
        return 'bg-green-600 text-white'
      default:
        return 'bg-gray-600 text-white'
    }
  }

  if (loading) {
    return (
      <div className="bg-dark-700 rounded-xl shadow-lg p-6 border border-gray-700">
        <div className="flex justify-center items-center h-48">
          <Spinner />
        </div>
      </div>
    )
  }

  return (
    <div className="bg-dark-700 rounded-xl shadow-lg p-6 border border-gray-700 fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-3 sm:space-y-0">
        <h2 className="text-xl font-bold text-white">Command Logs</h2>
        <div className="flex space-x-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-dark-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-discord focus:border-transparent w-full sm:w-64 transition-all"
            />
          </div>
          <button
            onClick={onRefresh}
            disabled={refreshing}
            className="p-2 bg-discord hover:bg-discord/90 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Refresh logs"
          >
            <RefreshCw className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {filteredLogs.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-lg">No logs found</p>
          <p className="text-sm mt-2">
            {logs.length === 0
              ? 'No command logs available yet.'
              : 'No logs match your search.'}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-600">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Time</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Username</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Command</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Input</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Response</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-600">
              {filteredLogs.map((log, index) => (
                <tr
                  key={index}
                  className={`${
                    index % 2 === 0 ? 'bg-dark-800/50' : 'bg-dark-800'
                  } hover:bg-gray-700/50 transition-colors`}
                >
                  <td className="px-4 py-3 text-sm text-gray-300 whitespace-nowrap">{log.time}</td>
                  <td className="px-4 py-3 text-sm text-gray-300 whitespace-nowrap">{log.username}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getBadgeClass(log.command)}`}>
                      {log.command}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-300">{log.input}</td>
                  <td className="px-4 py-3 text-sm text-gray-300">{log.response}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default LogsTable