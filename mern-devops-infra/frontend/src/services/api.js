import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
const client = axios.create({ baseURL, timeout: 8000 });

export async function fetchTasks() {
  const response = await client.get('/tasks');
  return response.data;
}

export async function createTask(task) {
  const response = await client.post('/tasks', task);
  return response.data;
}

export async function updateTask(taskId, task) {
  const response = await client.put(`/tasks/${taskId}`, task);
  return response.data;
}

export async function deleteTask(taskId) {
  await client.delete(`/tasks/${taskId}`);
}

export async function getHealth() {
  const response = await axios.get(`${baseURL}/health`);
  return response.data;
}
