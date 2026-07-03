const StatCard = ({ icon: Icon, title, value, color = 'text-discord' }) => {
  return (
    <div className="bg-dark-700 rounded-xl shadow-lg p-6 hover:scale-105 transform transition-all duration-300 border border-gray-700 hover:border-discord/50 group">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-white mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-full bg-dark-800 group-hover:bg-discord/10 transition-colors`}>
          <Icon className={`w-8 h-8 ${color}`} />
        </div>
      </div>
    </div>
  )
}

export default StatCard