/**
 * legacyController.js
 *
 * Modernized implementations replacing deprecated Node.js APIs:
 *
 * 1. punycode — uses the userland 'punycode' npm package
 * 2. url.parse() — replaced with WHATWG URL API (new URL())
 * 3. new Buffer() — replaced with Buffer.from()
 *
 * Compatible with Node 20, 22, and 24+.
 */

// ── 1. punycode ──────────────────────────────────────────────────────────────

const punycodeCheck = (req, res) => {
  try {
    // Use the userland punycode package (trailing slash differentiates from built-in)
    const punycode = require('punycode/');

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
      note: 'Using userland punycode package — compatible with all Node versions',
      data: results,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

// ── 2. WHATWG URL API ────────────────────────────────────────────────────────

const urlParseCheck = (req, res) => {
  try {
    const testUrl = req.query.url || 'https://user:pass@example.com:8080/path?foo=bar#hash';

    const parsed = new URL(testUrl);

    // Convert searchParams to a plain object for backward-compatible response
    const query = {};
    for (const [key, value] of parsed.searchParams) {
      query[key] = value;
    }

    res.json({
      success: true,
      note: 'Using WHATWG URL API — compatible with all Node versions',
      input: testUrl,
      data: {
        protocol: parsed.protocol,
        host: parsed.host,
        hostname: parsed.hostname,
        port: parsed.port,
        pathname: parsed.pathname,
        query,
        hash: parsed.hash,
        auth: parsed.username ? `${parsed.username}:${parsed.password}` : null,
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

// ── 3. Buffer.from() ─────────────────────────────────────────────────────────

const bufferConstructorCheck = (req, res) => {
  try {
    const { text = 'Hello Node upgrade!' } = req.body || {};

    const buf = Buffer.from(text, 'utf8');

    res.json({
      success: true,
      note: 'Using Buffer.from() — compatible with all Node versions.',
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
    });
  }
};

module.exports = { punycodeCheck, urlParseCheck, bufferConstructorCheck };
