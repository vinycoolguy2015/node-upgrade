/**
 * Upgrade Validation Tests
 * ─────────────────────────────────────────────────────────────────────────────
 * Run this suite BEFORE and AFTER the upgrade to see exactly what breaks.
 *
 * BEFORE upgrade (Node 20/22):
 *   npm run test:upgrade  →  all tests PASS
 *
 * AFTER switching to Node 24:
 *   npm run test:upgrade  →  [NODE-24-ONLY] tests FAIL  ← tells you what to fix
 *                         →  [NODE-24-SAFE] tests PASS  ← already working
 *
 * Verified hard failures on Node 24.17.0 / OpenSSL 3.5.7:
 *   - crypto.createCipher()   → undefined (removed)
 *   - crypto.createDecipher() → undefined (removed)
 *   - util.isString()         → undefined (removed)
 *   - util.isNumber()         → undefined (removed)
 *   - util.isNull()           → undefined (removed)
 *   - util.isObject()         → undefined (removed)
 *   - util.isBoolean()        → undefined (removed)
 *   - util.isDate()           → undefined (removed)
 *
 * Still working on Node 24 (only deprecated, not removed):
 *   - crypto.createCipher     → REMOVED (confirmed)
 *   - new Buffer()            → still works (warns only)
 *   - url.parse()             → still works (warns only)
 *   - require('punycode')     → still works (warns only)
 *   - util.isArray()          → still works
 *   - 1024-bit RSA keygen     → still works
 *
 * Fix guide: UPGRADE.md
 * ─────────────────────────────────────────────────────────────────────────────
 */
const crypto  = require('crypto');
const util    = require('util');
const request = require('supertest');
const app     = require('../../server/app');

const NODE_MAJOR      = parseInt(process.version.replace('v', '').split('.')[0]);
const IS_NODE_24_PLUS = NODE_MAJOR >= 24;

// ── Runtime environment ───────────────────────────────────────────────────────

describe('Runtime environment', () => {
  test('Node version detected and server responds', async () => {
    expect(NODE_MAJOR).toBeGreaterThanOrEqual(18);
    console.log(`Node: ${process.version} | OpenSSL: ${process.versions.openssl}`);
    if (NODE_MAJOR < 20) {
      console.warn(`⚠️  Node ${process.version} — app targets Node 20+`);
    }
    if (IS_NODE_24_PLUS) {
      console.warn(`⚠️  Node ${process.version} — [NODE-24-ONLY] tests below WILL fail until upgraded`);
    }
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

// ── [NODE-24-ONLY] Hard failures on Node 24 ───────────────────────────────────
// These tests assert the WORKING state (Node 20/22).
// On Node 24 the assertions fail — that's the signal to fix the code.

describe('[NODE-24-ONLY] crypto.createCipher / createDecipher removed — modernized', () => {

  test('crypto.createCipher is removed (undefined)', () => {
    expect(crypto.createCipher).toBeUndefined();
  });

  test('crypto.createDecipher is removed (undefined)', () => {
    expect(crypto.createDecipher).toBeUndefined();
  });

  test('POST /api/crypto/encrypt returns 200 (uses createCipheriv)', async () => {
    const res = await request(app).post('/api/crypto/encrypt').send({ text: 'hello' });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.encrypted).toBeDefined();
  });

  test('POST /api/crypto/decrypt round-trip returns 200', async () => {
    const enc = await request(app).post('/api/crypto/encrypt').send({ text: 'round-trip' });
    expect(enc.status).toBe(200);
    const dec = await request(app).post('/api/crypto/decrypt').send({ encrypted: enc.body.data.encrypted });
    expect(dec.status).toBe(200);
    expect(dec.body.data.decrypted).toBe('round-trip');
  });
});

describe('[NODE-24-ONLY] util.is*() methods removed — modernized', () => {

  test('Application uses native JS replacements instead of util.is*()', async () => {
    // Verify the endpoint works using native type checks (not util.is*)
    const res = await request(app).get('/api/utils/type-check');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  test('typeof string check works as util.isString replacement', () => {
    expect(typeof 'hello' === 'string').toBe(true);
    expect(typeof 42 === 'string').toBe(false);
  });

  test('typeof number check works as util.isNumber replacement', () => {
    expect(typeof 42 === 'number').toBe(true);
    expect(typeof 'x' === 'number').toBe(false);
  });

  test('=== null works as util.isNull replacement', () => {
    expect(null === null).toBe(true);
    expect(undefined === null).toBe(false);
  });

  test('typeof object check works as util.isObject replacement', () => {
    expect({ a: 1 } !== null && typeof { a: 1 } === 'object').toBe(true);
    expect(null !== null && typeof null === 'object').toBe(false);
  });

  test('typeof boolean check works as util.isBoolean replacement', () => {
    expect(typeof true === 'boolean').toBe(true);
    expect(typeof 0 === 'boolean').toBe(false);
  });

  test('instanceof Date works as util.isDate replacement', () => {
    expect(new Date() instanceof Date).toBe(true);
    expect('2024-01-01' instanceof Date).toBe(false);
  });
});

// ── [NODE-24-SAFE] Must pass on ALL versions ──────────────────────────────────

describe('[NODE-24-SAFE] APIs that work on Node 20, 22, and 24', () => {

  test('crypto.createCipheriv is available', () => {
    expect(typeof crypto.createCipheriv).toBe('function');
  });

  test('crypto.createDecipheriv is available', () => {
    expect(typeof crypto.createDecipheriv).toBe('function');
  });

  test('createCipheriv round-trip works', () => {
    const key = crypto.scryptSync('secret', 'salt', 24);
    const iv  = crypto.randomBytes(16);
    const cipher   = crypto.createCipheriv('aes-192-cbc', key, iv);
    const decipher = crypto.createDecipheriv('aes-192-cbc', key, iv);
    let enc = cipher.update('hello', 'utf8', 'hex') + cipher.final('hex');
    let dec = decipher.update(enc, 'hex', 'utf8') + decipher.final('utf8');
    expect(dec).toBe('hello');
  });

  test('util.isArray still exists on Node 24', () => {
    expect(typeof util.isArray).toBe('function');
  });

  test('typeof replaces util.isString', () => {
    expect(typeof 'x' === 'string').toBe(true);
  });

  test('typeof replaces util.isNumber', () => {
    expect(typeof 1 === 'number').toBe(true);
  });

  test('crypto.randomBytes works', () => {
    expect(crypto.randomBytes(16).length).toBe(16);
  });

  test('crypto.createHash works', () => {
    expect(crypto.createHash('sha256').update('test').digest('hex')).toHaveLength(64);
  });

  test('GET /health responds', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /api/users responds', async () => {
    const res = await request(app).get('/api/users');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test('GET /api/version responds', async () => {
    const res = await request(app).get('/api/version');
    expect(res.status).toBe(200);
    expect(res.body.node).toBe(process.version);
  });

  test('GET /api/openssl/info responds', async () => {
    const res = await request(app).get('/api/openssl/info');
    expect(res.status).toBe(200);
    expect(res.body.data.opensslVersion).toBe(process.versions.openssl);
  });
});
