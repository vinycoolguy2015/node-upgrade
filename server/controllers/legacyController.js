/**
 * legacyController.js
 *
 * Three additional Node 20 → 22/24 breaking patterns:
 *
 * ┌─────────────────────────────────────────────────────────────────┐
 * │ 1. punycode module (DEP0040)                                    │
 * │    Deprecated in Node 20 (warning only).                        │
 * │    Removed / throws ERR_MODULE_NOT_FOUND on Node 22+.           │
 * │    Fix: use the 'punycode' npm userland package instead.        │
 * ├─────────────────────────────────────────────────────────────────┤
 * │ 2. url.parse() (DEP0169)                                        │
 * │    Works on Node 20 (deprecation warning).                      │
 * │    Runtime-deprecated in Node 22, removed in Node 24.           │
 * │    Fix: use new URL() or the WHATWG URL API.                    │
 * ├─────────────────────────────────────────────────────────────────┤
 * │ 3. new Buffer() constructor (DEP0005)                           │
 * │    Works on Node 20 with warnings.                              │
 * │    Throws ERR_INVALID_ARG_TYPE on Node 22+ (strict mode).       │
 * │    Fix: use Buffer.from(), Buffer.alloc(), Buffer.allocUnsafe() │
 * └─────────────────────────────────────────────────────────────────┘
 */

const url = require('url');

// ── 1. punycode ──────────────────────────────────────────────────────────────

const punycodeCheck = (req, res) => {
  try {
    // ⚠️  BREAKS ON NODE 22+ — built-in punycode module removed
    // On Node 22+ require('punycode') throws ERR_MODULE_NOT_FOUND
    const punycode = require('punycode'); // eslint-disable-line node/no-deprecated-api

    const examples = [
      'münchen.de',
      'xn--mnchen-3ya.de',
      'bücher.example',
      'café.fr',
    ];

    const results = examples.map(domain => ({
      input: domain,
      toASCII: punycode.toASCII(domain),
      toUnicode: punycode.toUnicode(domain),
    }));

    res.json({
      success: true,
      note: 'Built-in punycode module used — removed in Node 22+',
      data: results,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
      note: 'punycode module has been removed in this Node version. Replace require("punycode") with the "punycode" npm package.',
    });
  }
};

// ── 2. url.parse() ───────────────────────────────────────────────────────────

const urlParseCheck = (req, res) => {
  try {
    const testUrl = req.query.url || 'https://user:pass@example.com:8080/path?foo=bar#hash';

    // ⚠️  BREAKS ON NODE 24 — url.parse() runtime-deprecated in Node 22,
    //     throws in Node 24. Use new URL() instead.
    const parsed = url.parse(testUrl, true); // eslint-disable-line node/no-deprecated-api

    res.json({
      success: true,
      note: 'url.parse() used — runtime-deprecated in Node 22, removed in Node 24',
      input: testUrl,
      data: {
        protocol: parsed.protocol,
        host: parsed.host,
        hostname: parsed.hostname,
        port: parsed.port,
        pathname: parsed.pathname,
        query: parsed.query,
        hash: parsed.hash,
        auth: parsed.auth,
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
      note: 'url.parse() has been removed in this Node version. Replace with: new URL(input)',
    });
  }
};

// ── 3. new Buffer() constructor ──────────────────────────────────────────────

const bufferConstructorCheck = (req, res) => {
  try {
    const { text = 'Hello Node upgrade!' } = req.body || {};

    // ⚠️  BREAKS ON NODE 22+ — new Buffer(string) throws ERR_INVALID_ARG_TYPE
    //     because the unsafe Buffer() constructor was removed.
    //     Fix: use Buffer.from(string, encoding)
    const buf = new Buffer(text); // eslint-disable-line no-buffer-constructor

    res.json({
      success: true,
      note: 'new Buffer() constructor used — throws on Node 22+. Use Buffer.from() instead.',
      data: {
        input: text,
        hex: buf.toString('hex'),
        base64: buf.toString('base64'),
        length: buf.length,
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
      note: 'new Buffer() constructor throws on Node 22+. Replace with Buffer.from(text, "utf8")',
    });
  }
};

module.exports = { punycodeCheck, urlParseCheck, bufferConstructorCheck };
