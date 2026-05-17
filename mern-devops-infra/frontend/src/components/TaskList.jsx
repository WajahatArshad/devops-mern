function TaskList({ tasks, loading, onToggle, onDelete }) {
  if (loading) {
    return <div className="empty-state">Loading tasks...</div>;
  }

  if (!tasks.length) {
    return <div className="empty-state">No tasks yet. Add one to get started.</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article key={task.id} className={`task-card ${task.status}`}>
          <header>
            <h3>{task.title}</h3>
            <span className={`status ${task.status}`}>{task.status}</span>
          </header>
          <p>{task.description || 'No description provided.'}</p>
          <div className="task-actions">
            <button onClick={() => onToggle(task)}>
              {task.status === 'completed' ? 'Mark pending' : 'Mark completed'}
            </button>
            <button className="danger" onClick={() => onDelete(task.id)}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default TaskList;
