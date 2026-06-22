/**
 * Integration tests for legacy API endpoints.
 * These all work on Node 20, 22, and 24 (deprecated but not removed).
 * Use npm run test:strict to surface them as errors via --throw-deprecation.
 */
const request = require('supertest');
const app = require('../../server/app');

describe('GET /api/legacy/punycode', () => {
  test('returns punycode results on all Node versions', async () => {
    const res = await request(app).get('/api/legacy/punycode');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    const munich = res.body.data.find(d => d.input === 'münchen.de');
    expect(munich.toASCII).toBe('xn--mnchen-3ya.de');
  });
});

describe('GET /api/legacy/url-parse', () => {
  test('returns parsed URL on all Node versions', async () => {
    const res = await request(app).get('/api/legacy/url-parse');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.protocol).toBe('https:');
    expect(res.body.data.hostname).toBe('example.com');
  });

  test('accepts custom url via query param', async () => {
    const res = await request(app)
      .get('/api/legacy/url-parse')
      .query({ url: 'http://test.com/foo?bar=1' });
    expect(res.status).toBe(200);
    expect(res.body.data.hostname).toBe('test.com');
    expect(res.body.data.query.bar).toBe('1');
  });
});

describe('POST /api/legacy/buffer-constructor', () => {
  test('returns buffer data on all Node versions', async () => {
    const res = await request(app)
      .post('/api/legacy/buffer-constructor')
      .send({ text: 'Hello' });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.hex).toBe('48656c6c6f');
  });

  test('uses default text when body is empty', async () => {
    const res = await request(app)
      .post('/api/legacy/buffer-constructor')
      .send({});
    expect(res.status).toBe(200);
    expect(res.body.data.input).toBe('Hello Node upgrade!');
  });
});
