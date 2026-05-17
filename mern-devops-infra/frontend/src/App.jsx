import { useEffect, useState } from 'react';
import { createTask, deleteTask, fetchTasks, updateTask, getHealth } from './services/api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import HealthPage from './components/HealthPage';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [health, setHealth] = useState(null);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const result = await fetchTasks();
      setTasks(result);
    } catch (err) {
      setError('Unable to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  const loadHealth = async () => {
    try {
      const status = await getHealth();
      setHealth(status);
    } catch (err) {
      setHealth({ status: 'unavailable' });
    }
  };

  useEffect(() => {
    loadTasks();
    loadHealth();
  }, []);

  const handleAddTask = async (task) => {
    try {
      const created = await createTask(task);
      setTasks((current) => [created, ...current]);
    } catch (err) {
      setError('Unable to create task.');
    }
  };

  const handleToggleStatus = async (task) => {
    try {
      const updated = await updateTask(task.id, {
        ...task,
        status: task.status === 'completed' ? 'pending' : 'completed'
      });
      setTasks((current) => current.map((item) => (item.id === updated.id ? updated : item)));
    } catch (err) {
      setError('Unable to update task.');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await deleteTask(taskId);
      setTasks((current) => current.filter((task) => task.id !== taskId));
    } catch (err) {
      setError('Unable to delete task.');
    }
  };

  return (
    <div className="app">
      <header className="hero">
        <div>
          <h1>MERN DevOps Todo</h1>
          <p>Simple Todo app with API integration, health checks, and environment-aware deployment.</p>
        </div>
        <div className="health-banner">
          {health ? <span className="healthy">API {health.status}</span> : <span className="unhealthy">Health unavailable</span>}
        </div>
      </header>

      <main>
        <section className="section">
          <TaskForm onSubmit={handleAddTask} />
        </section>

        <section className="section">
          {error && <div className="error">{error}</div>}
          <TaskList tasks={tasks} loading={loading} onToggle={handleToggleStatus} onDelete={handleDeleteTask} />
        </section>

        <section className="section">
          <HealthPage health={health} />
        </section>
      </main>
    </div>
  );
}

export default App;
