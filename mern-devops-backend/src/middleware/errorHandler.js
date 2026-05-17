import pinoHttp from 'pino-http'
import logger from '../utils/logger.js'

export const requestLogger = pinoHttp({ logger })

export const errorHandler = (err, req, res, next) => {
  logger.error({ err, method: req.method, path: req.path }, 'Request error')

  const status = err.status || 500
  const message = err.message || 'Internal server error'

  res.status(status).json({
    error: message,
    status,
    timestamp: new Date().toISOString(),
  })
}

export const notFoundHandler = (req, res) => {
  res.status(404).json({
    error: 'Not found',
    path: req.path,
    method: req.method,
  })
}
