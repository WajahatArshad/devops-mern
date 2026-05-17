import pg from 'pg'
import pino from 'pino'

const logger = pino()

const { Pool } = pg

const pool = new Pool({
  user: process.env.POSTGRES_USER || 'devuser',
  password: process.env.POSTGRES_PASSWORD || 'devpass',
  host: process.env.POSTGRES_HOST || 'localhost',
  port: process.env.POSTGRES_PORT || 5432,
  database: process.env.POSTGRES_DB || 'mern_dev',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
})

// Connection event handlers
pool.on('error', (err, client) => {
  logger.error({ err }, 'Unexpected error on idle client')
})

pool.on('connect', () => {
  logger.info('PostgreSQL connection pool created')
})

pool.on('remove', () => {
  logger.info('Client removed from pool')
})

// Health check query
export const checkDatabaseHealth = async () => {
  try {
    const result = await pool.query('SELECT NOW()')
    return {
      status: 'ok',
      timestamp: result.rows[0].now,
    }
  } catch (error) {
    logger.error({ error }, 'Database health check failed')
    throw error
  }
}

export default pool
