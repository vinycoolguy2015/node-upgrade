const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');
const cryptoController = require('../controllers/cryptoController');
const utilsController = require('../controllers/utilsController');
const legacyController = require('../controllers/legacyController');
const opensslController = require('../controllers/opensslController');

// Users CRUD
router.get('/users', usersController.getAll);
router.get('/users/:id', usersController.getById);
router.post('/users', usersController.create);
router.put('/users/:id', usersController.update);
router.delete('/users/:id', usersController.remove);

// Crypto endpoints — uses APIs removed in Node 22 (breaking change)
router.post('/crypto/encrypt', cryptoController.encrypt);
router.post('/crypto/decrypt', cryptoController.decrypt);

// Util endpoints — uses util methods removed in Node 22 (breaking change)
router.get('/utils/type-check', utilsController.typeCheck);

// Legacy API endpoints — three more Node 22/24 breaking patterns
router.get('/legacy/punycode', legacyController.punycodeCheck);
router.get('/legacy/url-parse', legacyController.urlParseCheck);
router.post('/legacy/buffer-constructor', legacyController.bufferConstructorCheck);

// OpenSSL endpoints — hard failure on Node 24 (OpenSSL 3.5 key size enforcement)
router.get('/openssl/info', opensslController.opensslInfo);
router.get('/openssl/weak-key', opensslController.generateWeakKey);
router.post('/openssl/sign', opensslController.signWithWeakKey);

// Node version info
router.get('/version', (req, res) => {
  const ver = process.versions;
  res.json({
    node: process.version,
    v8: ver.v8,
    uv: ver.uv,
    openssl: ver.openssl,
    platform: process.platform,
    arch: process.arch,
  });
});

module.exports = router;
