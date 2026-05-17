import request from 'supertest'
import app from '../src/index.js'

describe('Health Check Endpoint', () => {
  test('GET /health returns 200 with ok status', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200)

    expect(response.body).toHaveProperty('status', 'ok')
    expect(response.body).toHaveProperty('service', 'backend')
    expect(response.body).toHaveProperty('timestamp')
  })
})

describe('API Routes', () => {
  test('GET /tasks should return 200', async () => {
    const response = await request(app)
      .get('/tasks')
      .expect(200)

    expect(Array.isArray(response.body)).toBe(true)
  })

  test('GET /nonexistent should return 404', async () => {
    const response = await request(app)
      .get('/nonexistent')
      .expect(404)

    expect(response.body).toHaveProperty('error')
  })
})
