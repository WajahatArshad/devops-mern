import { useState } from 'react'
import './TodoForm.css'

export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async e => {
    e.preventDefault()
    setError('')

    if (!title.trim()) {
      setError('Title is required')
      return
    }

    try {
      await onAdd({
        title: title.trim(),
        description: description.trim() || null,
        status: 'pending',
      })
      setTitle('')
      setDescription('')
    } catch (err) {
      setError('Failed to create task')
    }
  }

  return (
    <form className='todo-form' onSubmit={handleSubmit}>
      <h3>Add New Task</h3>
      {error && <div className='form-error'>{error}</div>}

      <div className='form-group'>
        <label htmlFor='title'>Title *</label>
        <input
          id='title'
          type='text'
          placeholder='Enter task title'
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
      </div>

      <div className='form-group'>
        <label htmlFor='description'>Description</label>
        <textarea
          id='description'
          placeholder='Enter task description (optional)'
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows='3'
        ></textarea>
      </div>

      <button type='submit' className='btn btn-primary'>
        Add Task
      </button>
    </form>
  )
}
