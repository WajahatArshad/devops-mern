import 'dotenv/config';
import app from './app.js';
import pino from 'pino';

const logger = pino({ level: process.env.LOG_LEVEL || 'info' });
const port = process.env.BACKEND_PORT || 5000;

app.listen(port, () => {
  logger.info({ port }, `Backend server listening on port ${port}`);
});
