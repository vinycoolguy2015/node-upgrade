/**
 * Integration tests for OpenSSL info endpoint.
 * These are stable across all Node versions.
 */
const request = require('supertest');
const app = require('../../server/app');

const NODE_MAJOR = parseInt(process.version.replace('v', '').split('.')[0]);

describe('GET /api/openssl/info — stable on all versions', () => {
  test('returns OpenSSL version and node version', async () => {
    const res = await request(app).get('/api/openssl/info');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.opensslVersion).toBe(process.versions.openssl);
    expect(res.body.data.nodeVersion).toBe(process.version);
    expect(res.body.data.minimumRsaBits).toBeDefined();
    console.log(`OpenSSL: ${res.body.data.opensslVersion} | Min RSA: ${res.body.data.minimumRsaBits} bits`);
  });

  test('reports higher minimum RSA bits on Node 24+', async () => {
    const res = await request(app).get('/api/openssl/info');
    if (NODE_MAJOR >= 24) {
      expect(res.body.data.minimumRsaBits).toBe(2048);
    } else {
      expect(res.body.data.minimumRsaBits).toBe(1024);
    }
  });
});

describe('GET /api/openssl/weak-key — stable on all versions', () => {
  test('1024-bit key generation succeeds on all versions', async () => {
    const res = await request(app).get('/api/openssl/weak-key?bits=1024');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.modulusLength).toBe(1024);
    if (NODE_MAJOR >= 24) {
      expect(res.body.warning).toMatch(/2048/);
    }
  });

  test('2048-bit key generation succeeds on all versions', async () => {
    const res = await request(app).get('/api/openssl/weak-key?bits=2048');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.warning).toBeNull();
  });
});

describe('POST /api/openssl/sign — stable on all versions', () => {
  test('sign and verify with 1024-bit key works on all versions', async () => {
    const res = await request(app).post('/api/openssl/sign').send({ message: 'test' });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.verified).toBe(true);
  });
});
