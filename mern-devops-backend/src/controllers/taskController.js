import pool from '../db.js'
import logger from '../utils/logger.js'

// Get all tasks
export const getTasks = async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT id, title, description, status, created_at, updated_at FROM tasks ORDER BY created_at DESC'
    )
    res.json(result.rows)
  } catch (error) {
    next(error)
  }
}

// Get single task
export const getTask = async (req, res, next) => {
  try {
    const { id } = req.params
    const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id])

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    next(error)
  }
}

// Create task
export const createTask = async (req, res, next) => {
  const { title, description, status } = req.body

  if (!title) {
    return res.status(400).json({ error: 'Title is required' })
  }

  try {
    const result = await pool.query(
      'INSERT INTO tasks (title, description, status) VALUES ($1, $2, $3) RETURNING *',
      [title, description || null, status || 'pending']
    )

    logger.info({ taskId: result.rows[0].id }, 'Task created')
    res.status(201).json(result.rows[0])
  } catch (error) {
    next(error)
  }
}

// Update task
export const updateTask = async (req, res, next) => {
  const { id } = req.params
  const { title, description, status } = req.body

  try {
    const result = await pool.query(
      'SELECT * FROM tasks WHERE id = $1',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' })
    }

    const task = result.rows[0]
    const updatedResult = await pool.query(
      'UPDATE tasks SET title = $1, description = $2, status = $3, updated_at = NOW() WHERE id = $4 RETURNING *',
      [
        title !== undefined ? title : task.title,
        description !== undefined ? description : task.description,
        status !== undefined ? status : task.status,
        id,
      ]
    )

    logger.info({ taskId: id }, 'Task updated')
    res.json(updatedResult.rows[0])
  } catch (error) {
    next(error)
  }
}

// Delete task
export const deleteTask = async (req, res, next) => {
  const { id } = req.params

  try {
    const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id])

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' })
    }

    await pool.query('DELETE FROM tasks WHERE id = $1', [id])

    logger.info({ taskId: id }, 'Task deleted')
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}
