import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { requestLogger, errorHandler, notFoundHandler } from './middleware/errorHandler.js'
import { checkDatabaseHealth } from './db.js'
import taskRoutes from './routes/tasks.js'
import logger from './utils/logger.js'

const app = express()
const PORT = process.env.BACKEND_PORT || 5000

// Middleware
app.use(requestLogger)
app.use(express.json())
app.use(cors())

// Health check endpoint
app.get('/health', async (req, res, next) => {
  try {
    const dbHealth = await checkDatabaseHealth()
    res.json({
      status: 'ok',
      service: 'backend',
      timestamp: new Date().toISOString(),
      database: dbHealth.status,
    })
  } catch (error) {
    logger.error({ error }, 'Health check failed')
    res.status(503).json({
      status: 'error',
      service: 'backend',
      timestamp: new Date().toISOString(),
      database: 'disconnected',
    })
  }
})

// Metrics endpoint (for Prometheus)
app.get('/metrics', (req, res) => {
  res.set('Content-Type', 'text/plain')
  res.send('# HELP backend_requests_total Total requests received\n')
})

// API Routes
app.use('/tasks', taskRoutes)

// 404 handler
app.use(notFoundHandler)

// Error handler (must be last)
app.use(errorHandler)

// Start server
const server = app.listen(PORT, () => {
  logger.info({ port: PORT }, 'Backend server started')
})

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully')
  server.close(() => {
    logger.info('Server closed')
    process.exit(0)
  })
})

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down gracefully')
  server.close(() => {
    logger.info('Server closed')
    process.exit(0)
  })
})

export default app
