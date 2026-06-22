/**
 * opensslController.js
 *
 * NOTE: RSA key generation via crypto.generateKeyPairSync does NOT fail on
 * Node 24 even with OpenSSL 3.5. The key size restriction only applies in
 * TLS context validation, not raw key generation.
 *
 * This controller instead demonstrates the OpenSSL version difference
 * between Node 20/22 and Node 24, which is informational.
 */
const crypto = require('crypto');

// ── Key generation (informational — works on all versions) ───────────────────

const generateWeakKey = (req, res) => {
  try {
    const modulusLength = parseInt(req.query.bits || '1024', 10);

    const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
      modulusLength,
      publicKeyEncoding:  { type: 'spki',  format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    });

    const nodeMajor = parseInt(process.version.replace('v', '').split('.')[0]);
    const warning = modulusLength < 2048 && nodeMajor >= 24
      ? `WARNING: ${modulusLength}-bit RSA is below the recommended 2048-bit minimum for OpenSSL 3.5 (Node 24+). TLS handshakes with this key will be rejected.`
      : null;

    res.json({
      success: true,
      warning,
      note: `${modulusLength}-bit RSA key generated. OpenSSL: ${process.versions.openssl}`,
      data: {
        modulusLength,
        publicKeySnippet: publicKey.split('\n').slice(0, 3).join('\n') + '\n...',
        privateKeySnippet: privateKey.split('\n').slice(0, 3).join('\n') + '\n...',
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
      code: err.code || null,
    });
  }
};

// ── Sign with key ─────────────────────────────────────────────────────────────

const signWithWeakKey = (req, res) => {
  try {
    const { message = 'Hello Node upgrade!' } = req.body || {};

    const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
      modulusLength: 1024,
      publicKeyEncoding:  { type: 'spki',  format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    });

    const signature = crypto.sign('sha256', Buffer.from(message), privateKey);
    const isValid   = crypto.verify('sha256', Buffer.from(message), publicKey, signature);

    res.json({
      success: true,
      note: '1024-bit RSA sign/verify works on all Node versions. OpenSSL 3.5 key size restriction applies to TLS, not raw crypto.',
      data: {
        message,
        signatureHex: signature.toString('hex').slice(0, 32) + '...',
        verified: isValid,
        keyBits: 1024,
        opensslVersion: process.versions.openssl,
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
      code: err.code || null,
    });
  }
};

// ── OpenSSL version info ──────────────────────────────────────────────────────

const opensslInfo = (req, res) => {
  const nodeMajor = parseInt(process.version.replace('v', '').split('.')[0]);
  res.json({
    success: true,
    data: {
      nodeVersion:    process.version,
      opensslVersion: process.versions.openssl,
      securityLevelNote: nodeMajor >= 24
        ? 'OpenSSL 3.5 — security level 2 — RSA < 2048 bits rejected in TLS handshakes'
        : 'OpenSSL 3.x — security level 1 — RSA >= 1024 bits allowed',
      minimumRsaBits: nodeMajor >= 24 ? 2048 : 1024,
    },
  });
};

module.exports = { generateWeakKey, signWithWeakKey, opensslInfo };
