/**
 * Integration tests — tests the full HTTP stack via supertest.
 *
 * All endpoints should pass on Node 24+.
 */
const request = require('supertest');
const app = require('../../server/app');

// ── Health / Version (stable) ────────────────────────────────────────────────

describe('GET /health — stable across all Node versions', () => {
  test('returns 200 with status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.nodeVersion).toMatch(/^v\d+\.\d+\.\d+$/);
  });
});

describe('GET /api/version — stable across all Node versions', () => {
  test('returns node version details', async () => {
    const res = await request(app).get('/api/version');
    expect(res.status).toBe(200);
    expect(res.body.node).toMatch(/^v\d+\.\d+\.\d+$/);
    expect(res.body.v8).toBeDefined();
    expect(res.body.platform).toBeDefined();
  });
});

// ── Users CRUD (stable) ──────────────────────────────────────────────────────

describe('Users API — stable across all Node versions', () => {
  test('GET /api/users returns list', async () => {
    const res = await request(app).get('/api/users');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThanOrEqual(3);
  });

  test('GET /api/users/:id returns user', async () => {
    const res = await request(app).get('/api/users/1');
    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe('alice@example.com');
  });

  test('GET /api/users/:id returns 404 for unknown id', async () => {
    const res = await request(app).get('/api/users/9999');
    expect(res.status).toBe(404);
  });

  test('POST /api/users creates a user', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ name: 'Dave Test', email: 'dave@test.com' });
    expect(res.status).toBe(201);
    expect(res.body.data.name).toBe('Dave Test');
  });

  test('POST /api/users returns 400 without required fields', async () => {
    const res = await request(app).post('/api/users').send({ name: 'No Email' });
    expect(res.status).toBe(400);
  });

  test('PUT /api/users/:id updates a user', async () => {
    const res = await request(app)
      .put('/api/users/2')
      .send({ name: 'Bob Updated' });
    expect(res.status).toBe(200);
    expect(res.body.data.name).toBe('Bob Updated');
  });

  test('DELETE /api/users/:id removes a user', async () => {
    // First create one so we don't deplete seeded data
    const created = await request(app)
      .post('/api/users')
      .send({ name: 'To Delete', email: 'del@test.com' });
    const id = created.body.data.id;

    const res = await request(app).delete('/api/users/' + id);
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(id);
  });
});

// ── SPA fallback (stable) ────────────────────────────────────────────────────

describe('SPA fallback — stable', () => {
  test('GET /some-spa-route returns 200 (index.html)', async () => {
    const res = await request(app).get('/some-random-spa-route');
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/html/);
  });
});

// ── Crypto endpoints ─────────────────────────────────────────────────────────

describe('POST /api/crypto/encrypt', () => {
  test('encrypts text successfully', async () => {
    const res = await request(app).post('/api/crypto/encrypt').send({ text: 'hello world' });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.encrypted).toBeDefined();
  });

  test('returns 400 when text is missing', async () => {
    const res = await request(app).post('/api/crypto/encrypt').send({});
    expect(res.status).toBe(400);
  });
});

describe('POST /api/crypto/decrypt', () => {
  test('decrypt round-trip works', async () => {
    const enc = await request(app).post('/api/crypto/encrypt').send({ text: 'round trip test' });
    expect(enc.status).toBe(200);
    const dec = await request(app).post('/api/crypto/decrypt').send({ encrypted: enc.body.data.encrypted });
    expect(dec.status).toBe(200);
    expect(dec.body.data.decrypted).toBe('round trip test');
  });
});

describe('GET /api/utils/type-check', () => {
  test('returns type-check results', async () => {
    const res = await request(app).get('/api/utils/type-check');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});
