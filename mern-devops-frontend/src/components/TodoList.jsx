import TodoItem from './TodoItem'
import './TodoList.css'

export default function TodoList({ tasks, loading, error, onUpdate, onDelete }) {
  if (loading) {
    return <div className='todo-list loading'>Loading tasks...</div>
  }

  if (error) {
    return <div className='todo-list error'>Error: {error}</div>
  }

  if (tasks.length === 0) {
    return <div className='todo-list empty'>No tasks yet. Create one to get started!</div>
  }

  return (
    <div className='todo-list'>
      <h3>Tasks ({tasks.length})</h3>
      <div className='todo-items'>
        {tasks.map(task => (
          <TodoItem key={task.id} task={task} onUpdate={onUpdate} onDelete={onDelete} />
        ))}
      </div>
    </div>
  )
}
