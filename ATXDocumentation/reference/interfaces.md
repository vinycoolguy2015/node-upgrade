# Interfaces

## Module Exports (Public API Contracts)

### server/index.js
```javascript
module.exports = server;  // HTTP Server instance
```

### server/app.js
```javascript
module.exports = app;  // Express Application instance
```

### server/routes/api.js
```javascript
module.exports = router;  // Express Router
```

### server/controllers/usersController.js
```javascript
module.exports = {
  getAll,    // (req, res) => void — GET /api/users
  getById,   // (req, res) => void — GET /api/users/:id
  create,    // (req, res) => void — POST /api/users
  update,    // (req, res) => void — PUT /api/users/:id
  remove,    // (req, res) => void — DELETE /api/users/:id
};
```

### server/controllers/cryptoController.js
```javascript
module.exports = {
  encrypt,   // (req, res) => void — POST /api/crypto/encrypt
  decrypt,   // (req, res) => void — POST /api/crypto/decrypt
};
```

### server/controllers/utilsController.js
```javascript
module.exports = {
  typeCheck,  // (req, res) => void — GET /api/utils/type-check
};
```

### server/controllers/legacyController.js
```javascript
module.exports = {
  punycodeCheck,         // (req, res) => void — GET /api/legacy/punycode
  urlParseCheck,         // (req, res) => void — GET /api/legacy/url-parse
  bufferConstructorCheck, // (req, res) => void — POST /api/legacy/buffer-constructor
};
```

### server/controllers/opensslController.js
```javascript
module.exports = {
  generateWeakKey,  // (req, res) => void — GET /api/openssl/weak-key
  signWithWeakKey,  // (req, res) => void — POST /api/openssl/sign
  opensslInfo,      // (req, res) => void — GET /api/openssl/info
};
```

### server/middleware/errorHandler.js
```javascript
module.exports = {
  errorHandler,  // (err, req, res, next) => void — Express error middleware
};
```

## Controller Function Signatures

All controller functions follow the Express handler pattern:
```
(req: express.Request, res: express.Response) => void
```

No controllers use `next()` — errors are either caught internally or fall through to the global error handler.

## Related Documentation

- [Program Structure](program-structure.md)
- [API Reference](api-reference.md)
- [Modules](modules.md)
