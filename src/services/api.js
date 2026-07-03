import axios from 'axios'

// Base URL for API – replace with your Render URL or any endpoint
const API_BASE_URL = 'https://my-bot-fa1l.onrender.com/api'

export const getLogs = async () => {
  const response = await axios.get(`${API_BASE_URL}/logs`)
  return response.data
}