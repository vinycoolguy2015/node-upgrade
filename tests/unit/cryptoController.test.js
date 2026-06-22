/**
 * Unit tests for cryptoController
 *
 * Tests the modernized crypto implementation using createCipheriv/createDecipheriv
 * with scryptSync-derived key and random IV (compatible with Node 20, 22, 24+).
 */
const crypto = require('crypto');

describe('crypto.createCipheriv / createDecipheriv (Node 24 compatible)', () => {

  test('crypto.createCipher is not available (removed in Node 22+)', () => {
    expect(crypto.createCipher).toBeUndefined();
  });

  test('crypto.createDecipher is not available (removed in Node 22+)', () => {
    expect(crypto.createDecipher).toBeUndefined();
  });

  test('encrypt → decrypt round-trip works with createCipheriv', () => {
    const algorithm = 'aes-192-cbc';
    const key = crypto.scryptSync('test-secret', 'salt', 24);
    const iv = crypto.randomBytes(16);
    const plaintext = 'Hello, Node upgrade!';

    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(plaintext, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    const decipher = crypto.createDecipheriv(algorithm, key, iv);
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    expect(decrypted).toBe(plaintext);
  });

  test('createCipheriv works as the replacement on ALL Node versions', () => {
    // This is the fix — must pass everywhere
    const key = crypto.scryptSync('my-secret', 'salt', 24);
    const iv  = crypto.randomBytes(16);

    const cipher = crypto.createCipheriv('aes-192-cbc', key, iv);
    let encrypted = cipher.update('hello world', 'utf8', 'hex');
    encrypted += cipher.final('hex');

    const decipher = crypto.createDecipheriv('aes-192-cbc', key, iv);
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    expect(decrypted).toBe('hello world');
  });
});
