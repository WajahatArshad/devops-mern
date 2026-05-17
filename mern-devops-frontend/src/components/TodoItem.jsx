import { useState } from 'react'
import './TodoItem.css'

export default function TodoItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(task.title)
  const [editedDescription, setEditedDescription] = useState(task.description || '')
  const [isDeleting, setIsDeleting] = useState(false)

  const handleSave = async () => {
    if (!editedTitle.trim()) {
      alert('Title cannot be empty')
      return
    }

    try {
      await onUpdate(task.id, {
        title: editedTitle.trim(),
        description: editedDescription.trim() || null,
        status: task.status,
      })
      setIsEditing(false)
    } catch (error) {
      alert('Failed to update task')
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return
    }

    setIsDeleting(true)
    try {
      await onDelete(task.id)
    } catch (error) {
      alert('Failed to delete task')
      setIsDeleting(false)
    }
  }

  const toggleStatus = async () => {
    const newStatus = task.status === 'pending' ? 'completed' : 'pending'
    try {
      await onUpdate(task.id, {
        ...task,
        status: newStatus,
      })
    } catch (error) {
      alert('Failed to update task status')
    }
  }

  if (isEditing) {
    return (
      <div className='todo-item editing'>
        <div className='edit-form'>
          <input
            type='text'
            value={editedTitle}
            onChange={e => setEditedTitle(e.target.value)}
            placeholder='Task title'
          />
          <textarea
            value={editedDescription}
            onChange={e => setEditedDescription(e.target.value)}
            placeholder='Task description'
            rows='2'
          ></textarea>
          <div className='edit-actions'>
            <button className='btn btn-save' onClick={handleSave}>
              Save
            </button>
            <button className='btn btn-cancel' onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`todo-item ${task.status}`}>
      <div className='todo-content'>
        <div className='todo-header'>
          <input
            type='checkbox'
            checked={task.status === 'completed'}
            onChange={toggleStatus}
            className='todo-checkbox'
          />
          <h4 className='todo-title'>{task.title}</h4>
        </div>
        {task.description && <p className='todo-description'>{task.description}</p>}
        <div className='todo-meta'>
          <span className={`todo-status ${task.status}`}>{task.status}</span>
          {task.created_at && (
            <span className='todo-date'>
              {new Date(task.created_at).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
      <div className='todo-actions'>
        <button className='btn btn-edit' onClick={() => setIsEditing(true)}>
          Edit
        </button>
        <button className='btn btn-delete' onClick={handleDelete} disabled={isDeleting}>
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  )
}
