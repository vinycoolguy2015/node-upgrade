/**
 * Unit tests for legacy APIs — documents what's deprecated vs actually removed.
 *
 * Verified on Node 24.17.0 / OpenSSL 3.5.7:
 *   - require('punycode') → still works (deprecation warning only)
 *   - url.parse()         → still works (deprecation warning only)
 *   - new Buffer()        → still works (deprecation warning only)
 *
 * These are "soft" deprecated. Use --throw-deprecation to surface them as errors.
 * Run: npm run test:strict  to treat all deprecation warnings as hard failures.
 */
const url = require('url');

describe('Built-in punycode module — deprecated (DEP0040)', () => {
  test('require("punycode") still works on all current Node versions', () => {
    // Still present on Node 24, just emits deprecation warning
    expect(() => require('punycode')).not.toThrow();
  });

  test('punycode.toASCII encodes international domain', () => {
    const punycode = require('punycode'); // eslint-disable-line node/no-deprecated-api
    expect(punycode.toASCII('münchen.de')).toBe('xn--mnchen-3ya.de');
  });

  test('punycode.toUnicode decodes punycode domain', () => {
    const punycode = require('punycode'); // eslint-disable-line node/no-deprecated-api
    expect(punycode.toUnicode('xn--mnchen-3ya.de')).toBe('münchen.de');
  });

  test('modern replacement: URL API handles IDN correctly', () => {
    // Use WHATWG URL instead of punycode directly
    const u = new URL('https://münchen.de/path');
    expect(u.hostname).toBe('xn--mnchen-3ya.de');
  });
});

describe('url.parse() — deprecated DEP0169', () => {
  const TEST_URL = 'https://user:pass@example.com:8080/path?foo=bar#hash';

  test('url.parse still works on all current Node versions', () => {
    // Still present on Node 24
    expect(typeof url.parse).toBe('function');
    const parsed = url.parse(TEST_URL, true); // eslint-disable-line node/no-deprecated-api
    expect(parsed.hostname).toBe('example.com');
  });

  test('new URL() is the modern replacement — works on all versions', () => {
    const parsed = new URL(TEST_URL);
    expect(parsed.protocol).toBe('https:');
    expect(parsed.hostname).toBe('example.com');
    expect(parsed.port).toBe('8080');
    expect(parsed.searchParams.get('foo')).toBe('bar');
  });
});

describe('new Buffer() constructor — deprecated DEP0005', () => {
  test('new Buffer() still works on all current Node versions', () => {
    // Still present on Node 24, just emits deprecation warning
    expect(() => new Buffer('test')).not.toThrow(); // eslint-disable-line no-buffer-constructor
  });

  test('Buffer.from() is the modern replacement — works on all versions', () => {
    const buf = Buffer.from('Hello Node upgrade!', 'utf8');
    expect(buf.toString('utf8')).toBe('Hello Node upgrade!');
  });

  test('Buffer.alloc() is safe replacement for new Buffer(size)', () => {
    const buf = Buffer.alloc(10);
    expect(buf.length).toBe(10);
    expect(buf.every(b => b === 0)).toBe(true);
  });
});
