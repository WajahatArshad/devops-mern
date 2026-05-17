import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
})

// Task API endpoints
export const taskApi = {
  // Get all tasks
  getTasks: async () => {
    try {
      const response = await api.get('/tasks')
      return response.data
    } catch (error) {
      console.error('Error fetching tasks:', error)
      throw error
    }
  },

  // Get single task
  getTask: async id => {
    try {
      const response = await api.get(`/tasks/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching task ${id}:`, error)
      throw error
    }
  },

  // Create new task
  createTask: async taskData => {
    try {
      const response = await api.post('/tasks', taskData)
      return response.data
    } catch (error) {
      console.error('Error creating task:', error)
      throw error
    }
  },

  // Update task
  updateTask: async (id, taskData) => {
    try {
      const response = await api.put(`/tasks/${id}`, taskData)
      return response.data
    } catch (error) {
      console.error(`Error updating task ${id}:`, error)
      throw error
    }
  },

  // Delete task
  deleteTask: async id => {
    try {
      const response = await api.delete(`/tasks/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error deleting task ${id}:`, error)
      throw error
    }
  },
}

// Health check
export const healthApi = {
  checkHealth: async () => {
    try {
      const response = await api.get('/health')
      return response.data
    } catch (error) {
      console.error('Error checking health:', error)
      throw error
    }
  },
}

export default api
