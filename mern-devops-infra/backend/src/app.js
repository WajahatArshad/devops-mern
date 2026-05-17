import express from 'express';
import cors from 'cors';
import tasksRouter from './routes/tasks.js';
import healthRouter from './routes/health.js';
import { requestMetrics, handleMetrics } from './metrics.js';
import requestLogger from './middleware/requestLogger.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(requestLogger);
app.use(requestMetrics);

app.use('/api/tasks', tasksRouter);
app.use('/api/health', healthRouter);
app.get('/metrics', handleMetrics);

app.get('/', (req, res) => {
  res.json({ status: 'backend online' });
});

app.use(errorHandler);

export default app;
