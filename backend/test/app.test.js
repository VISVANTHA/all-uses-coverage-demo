const request = require('supertest');
const { createApp } = require('../src/app');

describe('backend app', () => {
  const app = createApp();

  test('health check returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('creates and retrieves a record', async () => {
    const created = await request(app).post('/api/records').send({ name: 'sample' });
    expect(created.status).toBe(201);

    const fetched = await request(app).get(`/api/records/${created.body.id}`);
    expect(fetched.status).toBe(200);
    expect(fetched.body.name).toBe('sample');
  });

  test('rejects record without a name', async () => {
    const res = await request(app).post('/api/records').send({});
    expect(res.status).toBe(400);
  });

  test('returns 404 for missing record', async () => {
    const res = await request(app).get('/api/records/999999');
    expect(res.status).toBe(404);
  });
});
