/**
 * Unit tests for cryptoController
 *
 * On Node 20/22 → crypto.createCipher/createDecipher exist and work
 * On Node 24+   → both are undefined — TypeError thrown (hard failure)
 */
const crypto = require('crypto');

const NODE_MAJOR = parseInt(process.version.replace('v', '').split('.')[0]);
const IS_NODE_24_PLUS = NODE_MAJOR >= 24;

describe('crypto.createCipher / createDecipher (removed in Node 24)', () => {

  test('crypto.createCipher is a function on Node 20/22, gone on Node 24+', () => {
    if (IS_NODE_24_PLUS) {
      expect(crypto.createCipher).toBeUndefined();
    } else {
      expect(typeof crypto.createCipher).toBe('function');
    }
  });

  test('crypto.createDecipher is a function on Node 20/22, gone on Node 24+', () => {
    if (IS_NODE_24_PLUS) {
      expect(crypto.createDecipher).toBeUndefined();
    } else {
      expect(typeof crypto.createDecipher).toBe('function');
    }
  });

  test('encrypt → decrypt round-trip works on Node 20/22', () => {
    if (IS_NODE_24_PLUS) {
      console.warn('SKIPPED: crypto.createCipher removed in Node 24. Replace with createCipheriv.');
      return;
    }
    const algorithm = 'aes-192-cbc';
    const secret    = 'test-secret';
    const plaintext = 'Hello, Node upgrade!';

    const cipher = crypto.createCipher(algorithm, secret);
    let encrypted = cipher.update(plaintext, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    const decipher = crypto.createDecipher(algorithm, secret);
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
