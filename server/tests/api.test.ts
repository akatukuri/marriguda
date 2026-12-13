import request from 'supertest';
import { afterAll, describe, expect, it } from 'vitest';

process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = 'postgresql://marriguda:test@127.0.0.1:5432/marriguda';
process.env.JWT_SECRET = 'test-only-secret-with-at-least-thirty-two-characters';
process.env.WEB_ORIGIN = 'http://localhost:5173';

const { app } = await import('../src/app.js');
const { prisma } = await import('../src/configs/prisma.js');

afterAll(async () => prisma.$disconnect());

describe('REST API integration', () => {
  it('exposes a liveness endpoint with security headers', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
    expect(response.headers['x-content-type-options']).toBe('nosniff');
  });

  it('rejects invalid public contact messages before database access', async () => {
    const browser = request.agent(app);
    const tokenResponse = await browser.get('/api/v1/security/csrf-token');
    const response = await browser
      .post('/api/v1/public/contact-messages')
      .set('X-CSRF-Token', tokenResponse.body.token)
      .send({ name: 'x', email: 'invalid', subject: 'x', message: 'x' });
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('returns a stable error for malformed JSON', async () => {
    const response = await request(app)
      .post('/api/v1/public/contact-messages')
      .set('Content-Type', 'application/json')
      .send('{"name":');
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('INVALID_JSON');
  });
});
