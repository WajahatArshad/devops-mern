import { useTask } from './hooks/useTask'
import HealthCheck from './components/HealthCheck'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import './App.css'

export default function App() {
  const { tasks, loading, error, addTask, updateTaskItem, deleteTaskItem } = useTask()

  return (
    <div className='app'>
      <header className='app-header'>
        <div className='container'>
          <h1>📝 Task Manager</h1>
          <p>A simple MERN + DevOps application</p>
        </div>
      </header>

      <main className='app-main'>
        <div className='container'>
          <HealthCheck />

          <div className='layout'>
            <section className='form-section'>
              <TodoForm onAdd={addTask} />
            </section>

            <section className='list-section'>
              <TodoList
                tasks={tasks}
                loading={loading}
                error={error}
                onUpdate={updateTaskItem}
                onDelete={deleteTaskItem}
              />
            </section>
          </div>
        </div>
      </main>

      <footer className='app-footer'>
        <p>MERN DevOps Infrastructure • Made with ❤️</p>
      </footer>
    </div>
  )
}
