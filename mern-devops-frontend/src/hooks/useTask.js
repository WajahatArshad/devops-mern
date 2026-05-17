import { useState, useEffect } from 'react'
import { taskApi } from '../services/api'

export function useTask() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchTasks = async () => {
    setLoading(true)
    try {
      const data = await taskApi.getTasks()
      setTasks(data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const addTask = async taskData => {
    try {
      const newTask = await taskApi.createTask(taskData)
      setTasks([...tasks, newTask])
      setError(null)
      return newTask
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const updateTaskItem = async (id, taskData) => {
    try {
      const updated = await taskApi.updateTask(id, taskData)
      setTasks(tasks.map(t => (t.id === id ? updated : t)))
      setError(null)
      return updated
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const deleteTaskItem = async id => {
    try {
      await taskApi.deleteTask(id)
      setTasks(tasks.filter(t => t.id !== id))
      setError(null)
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    addTask,
    updateTaskItem,
    deleteTaskItem,
  }
}
