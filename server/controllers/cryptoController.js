/**
 * cryptoController.js
 *
 * Uses crypto.createCipheriv() / crypto.createDecipheriv() with an explicit
 * key (derived via scryptSync) and a random IV. The IV is prepended to the
 * ciphertext as hex so that decrypt can extract it.
 *
 * Compatible with Node 20, 22, and 24+.
 */
const crypto = require('crypto');

const ALGORITHM = 'aes-192-cbc';
const SECRET    = process.env.APP_SECRET || 'default-secret';
const KEY       = crypto.scryptSync(SECRET, 'salt', 24);
const IV_LENGTH = 16; // AES CBC IV is always 16 bytes

const encrypt = (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ success: false, error: 'text is required' });
    }

    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    // Prepend IV as hex so decrypt can recover it
    const result = iv.toString('hex') + encrypted;

    res.json({ success: true, data: { encrypted: result } });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const decrypt = (req, res) => {
  try {
    const { encrypted } = req.body;
    if (!encrypted) {
      return res.status(400).json({ success: false, error: 'encrypted text is required' });
    }

    // Extract IV from the first 32 hex chars (16 bytes)
    const iv = Buffer.from(encrypted.slice(0, IV_LENGTH * 2), 'hex');
    const ciphertext = encrypted.slice(IV_LENGTH * 2);

    const decipher = crypto.createDecipheriv(ALGORITHM, KEY, iv);
    let decrypted = decipher.update(ciphertext, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    res.json({ success: true, data: { decrypted } });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

module.exports = { encrypt, decrypt };
