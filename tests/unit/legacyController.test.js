/**
 * Unit tests for legacy APIs — modernized implementations.
 *
 * Tests the userland punycode package, WHATWG URL API, and Buffer.from()
 * which replace the deprecated built-in punycode, url.parse(), and new Buffer().
 *
 * Compatible with Node 20, 22, and 24+.
 */

describe('Userland punycode package (replaces built-in DEP0040)', () => {
  test('require("punycode/") loads the userland package', () => {
    expect(() => require('punycode/')).not.toThrow();
  });

  test('punycode.toASCII encodes international domain', () => {
    const punycode = require('punycode/');
    expect(punycode.toASCII('münchen.de')).toBe('xn--mnchen-3ya.de');
  });

  test('punycode.toUnicode decodes punycode domain', () => {
    const punycode = require('punycode/');
    expect(punycode.toUnicode('xn--mnchen-3ya.de')).toBe('münchen.de');
  });

  test('modern replacement: URL API handles IDN correctly', () => {
    // Use WHATWG URL instead of punycode directly
    const u = new URL('https://münchen.de/path');
    expect(u.hostname).toBe('xn--mnchen-3ya.de');
  });
});

describe('WHATWG URL API (replaces deprecated url.parse DEP0169)', () => {
  const TEST_URL = 'https://user:pass@example.com:8080/path?foo=bar#hash';

  test('new URL() parses URLs correctly', () => {
    const parsed = new URL(TEST_URL);
    expect(parsed.protocol).toBe('https:');
    expect(parsed.hostname).toBe('example.com');
    expect(parsed.port).toBe('8080');
    expect(parsed.searchParams.get('foo')).toBe('bar');
  });

  test('new URL() provides all expected properties', () => {
    const parsed = new URL(TEST_URL);
    expect(parsed.hash).toBe('#hash');
    expect(parsed.pathname).toBe('/path');
    expect(parsed.username).toBe('user');
    expect(parsed.password).toBe('pass');
  });
});

describe('Buffer.from() (replaces deprecated new Buffer() DEP0005)', () => {
  test('Buffer.from() creates buffer from string', () => {
    const buf = Buffer.from('Hello Node upgrade!', 'utf8');
    expect(buf.toString('utf8')).toBe('Hello Node upgrade!');
  });

  test('Buffer.alloc() is safe replacement for new Buffer(size)', () => {
    const buf = Buffer.alloc(10);
    expect(buf.length).toBe(10);
    expect(buf.every(b => b === 0)).toBe(true);
  });

  test('Buffer.from() produces correct hex encoding', () => {
    const buf = Buffer.from('Hello', 'utf8');
    expect(buf.toString('hex')).toBe('48656c6c6f');
  });
});
