/**
 * cryptoController.js
 *
 * INTENTIONAL NODE 24 BREAK — crypto.createCipher/createDecipher removed
 * -----------------------------------------------------------------------
 * crypto.createCipher() and crypto.createDecipher() were deprecated
 * in Node 10 (DEP0106) and REMOVED in Node 24.
 *
 * On Node 20/22 → works (with deprecation warnings)
 * On Node 24+   → TypeError: crypto.createCipher is not a function
 *
 * Fix: replace with crypto.createCipheriv() / crypto.createDecipheriv()
 *      using an explicit key (via scryptSync) and a random IV.
 * -----------------------------------------------------------------------
 */
const crypto = require('crypto');

const ALGORITHM = 'aes-192-cbc';
const SECRET    = process.env.APP_SECRET || 'default-secret';

const encrypt = (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ success: false, error: 'text is required' });
    }

    // ⚠️  BREAKS ON NODE 24 — crypto.createCipher removed
    const cipher = crypto.createCipher(ALGORITHM, SECRET);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    res.json({ success: true, data: { encrypted } });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
      note: 'crypto.createCipher removed in Node 24. Fix: use crypto.createCipheriv() with an explicit key and IV.',
    });
  }
};

const decrypt = (req, res) => {
  try {
    const { encrypted } = req.body;
    if (!encrypted) {
      return res.status(400).json({ success: false, error: 'encrypted text is required' });
    }

    // ⚠️  BREAKS ON NODE 24 — crypto.createDecipher removed
    const decipher = crypto.createDecipher(ALGORITHM, SECRET);
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    res.json({ success: true, data: { decrypted } });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
      note: 'crypto.createDecipher removed in Node 24. Fix: use crypto.createDecipheriv() with the same key and IV used during encryption.',
    });
  }
};

module.exports = { encrypt, decrypt };
