/**
 * Unit tests for OpenSSL version differences between Node versions.
 *
 * Note: crypto.generateKeyPairSync with 1024-bit RSA works on ALL Node versions
 * including Node 24. The OpenSSL 3.5 key size restriction applies to TLS
 * handshakes only, not raw key generation.
 *
 * This suite documents what IS different: the OpenSSL version itself,
 * and confirms that the safe replacement (2048-bit) works everywhere.
 */
const crypto = require('crypto');

const NODE_MAJOR = parseInt(process.version.replace('v', '').split('.')[0]);

describe('OpenSSL version and RSA key generation across Node versions', () => {

  test('reports correct OpenSSL version', () => {
    expect(typeof process.versions.openssl).toBe('string');
    console.log(`OpenSSL: ${process.versions.openssl} (Node ${process.version})`);
    if (NODE_MAJOR >= 24) {
      // Node 24 ships with OpenSSL 3.5.x
      const [major, minor] = process.versions.openssl.split('.').map(Number);
      expect(major).toBe(3);
      expect(minor).toBeGreaterThanOrEqual(5);
    }
  });

  test('2048-bit RSA key generation works on ALL Node versions', () => {
    expect(() => {
      crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
    }).not.toThrow();
  });

  test('1024-bit RSA key generation works on all Node versions (keygen only)', () => {
    // Note: TLS handshakes with this key would fail on Node 24 / OpenSSL 3.5
    expect(() => {
      crypto.generateKeyPairSync('rsa', { modulusLength: 1024 });
    }).not.toThrow();
  });

  test('sign + verify with 2048-bit key works on ALL Node versions', () => {
    const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
    const message = Buffer.from('Hello upgrade!');
    const sig = crypto.sign('sha256', message, privateKey);
    const ok  = crypto.verify('sha256', message, publicKey, sig);
    expect(ok).toBe(true);
  });

  test('createCipheriv works as modern crypto replacement on ALL versions', () => {
    const key = crypto.scryptSync('secret', 'salt', 24);
    const iv  = crypto.randomBytes(16);
    const cipher   = crypto.createCipheriv('aes-192-cbc', key, iv);
    const decipher = crypto.createDecipheriv('aes-192-cbc', key, iv);
    let enc = cipher.update('test', 'utf8', 'hex') + cipher.final('hex');
    let dec = decipher.update(enc, 'hex', 'utf8') + decipher.final('utf8');
    expect(dec).toBe('test');
  });
});
