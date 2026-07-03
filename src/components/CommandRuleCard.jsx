import { useState, useEffect } from 'react'
import { Save } from 'lucide-react'
import toast from 'react-hot-toast'

const CommandRuleCard = ({ command, defaultResponse }) => {
  const storageKey = `commandRule_${command.replace('/', '')}`
  const [response, setResponse] = useState(defaultResponse)

  useEffect(() => {
    const saved = localStorage.getItem(storageKey)
    if (saved) {
      setResponse(saved)
    }
  }, [storageKey])

  const handleSave = () => {
    localStorage.setItem(storageKey, response)
    toast.success(`${command} response saved!`)
  }

  return (
    <div className="bg-dark-700 rounded-xl shadow-lg p-6 border border-gray-700 transition-all hover:border-discord/50 fade-in">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center">
        <span className="w-8 h-8 rounded-full bg-discord/20 flex items-center justify-center mr-2">
          <span className="text-discord text-sm font-bold">/</span>
        </span>
        {command}
      </h3>
      <textarea
        value={response}
        onChange={(e) => setResponse(e.target.value)}
        rows={3}
        className="w-full px-4 py-3 bg-dark-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-discord focus:border-transparent transition-all resize-none"
      />
      <button
        onClick={handleSave}
        className="mt-4 flex items-center space-x-2 px-5 py-2.5 bg-discord hover:bg-discord/90 text-white rounded-lg transition-colors duration-200"
      >
        <Save size={16} />
        <span>Save Response</span>
      </button>
    </div>
  )
}

export default CommandRuleCard