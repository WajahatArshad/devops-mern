import { query } from '../db.js';

export async function listTasks(req, res, next) {
  try {
    const result = await query('SELECT id, title, description, status, created_at, updated_at FROM tasks ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
}

export async function createTask(req, res, next) {
  try {
    const { title, description, status } = req.body;
    if (!title || typeof title !== 'string') {
      return res.status(400).json({ message: 'Task title is required' });
    }
    const result = await query(
      'INSERT INTO tasks (title, description, status) VALUES ($1, $2, $3) RETURNING id, title, description, status, created_at, updated_at',
      [title.trim(), description || '', status || 'pending']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
}

export async function updateTask(req, res, next) {
  try {
    const taskId = parseInt(req.params.id, 10);
    const { title, description, status } = req.body;
    const result = await query(
      'UPDATE tasks SET title = $1, description = $2, status = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING id, title, description, status, created_at, updated_at',
      [title || '', description || '', status || 'pending', taskId]
    );

    if (!result.rowCount) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
}

export async function deleteTask(req, res, next) {
  try {
    const taskId = parseInt(req.params.id, 10);
    const result = await query('DELETE FROM tasks WHERE id = $1', [taskId]);
    if (!result.rowCount) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
