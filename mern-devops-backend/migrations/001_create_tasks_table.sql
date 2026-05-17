-- Create tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Create index on status for faster queries
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON tasks(created_at DESC);

-- Insert seed data
INSERT INTO tasks (title, description, status) VALUES
  ('Setup Docker environment', 'Configure Docker Desktop with WSL integration', 'completed'),
  ('Implement frontend components', 'Create TodoList, TodoForm, and HealthCheck components', 'completed'),
  ('Setup Express backend', 'Initialize Express app with PostgreSQL connection', 'completed'),
  ('Create API endpoints', 'Implement CRUD operations for tasks', 'in progress'),
  ('Add monitoring stack', 'Setup Prometheus and Grafana', 'pending'),
  ('Configure CI/CD pipelines', 'Setup GitHub Actions workflows', 'pending');
