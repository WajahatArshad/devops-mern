import request from 'supertest';
import app from '../src/app.js';

describe('Backend health endpoints', () => {
  it('returns backend status', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('backend online');
  });

  it('returns /metrics content type', async () => {
    const response = await request(app).get('/metrics');
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/text\/plain/);
  });
});
