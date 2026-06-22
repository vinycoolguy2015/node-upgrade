# Program Structure

## Directory Layout

```
node-upgrade-testbed/
├── server/                    # Backend application
│   ├── index.js              # Entry point — server bootstrap
│   ├── app.js                # Express app configuration
│   ├── routes/
│   │   └── api.js            # API route definitions
│   ├── controllers/
│   │   ├── usersController.js       # User CRUD operations
│   │   ├── cryptoController.js      # Encryption/decryption (Node 24 breaking)
│   │   ├── utilsController.js       # Type checking (Node 24 breaking)
│   │   ├── legacyController.js      # Deprecated API demos
│   │   └── opensslController.js     # RSA key generation/signing
│   └── middleware/
│       └── errorHandler.js   # Global error handler
├── public/                   # Frontend SPA (static files)
│   ├── index.html            # HTML shell
│   ├── app.js                # Client-side application logic
│   └── styles.css            # Stylesheet
├── tests/                    # Test suite
│   ├── unit/                 # Unit tests (one per controller)
│   │   ├── cryptoController.test.js
│   │   ├── legacyController.test.js
│   │   ├── opensslController.test.js
│   │   ├── usersController.test.js
│   │   └── utilsController.test.js
│   ├── integration/          # HTTP integration tests
│   │   ├── api.test.js
│   │   ├── legacy-api.test.js
│   │   └── openssl.test.js
│   └── upgrade/              # Node version compatibility tests
│       └── node-compatibility.test.js
├── package.json              # Project manifest
├── package-lock.json         # Dependency lock file
├── .env                      # Environment variables
├── .gitignore                # Git exclusions
├── README.md                 # Project documentation
└── UPGRADE.md                # Node.js upgrade guide
```

## Module System

- **CommonJS** (`require()` / `module.exports`) throughout
- No ES modules (no `import`/`export` syntax)
- No transpilation or bundling

## File Count by Category

| Category | Count | Lines (approx) |
|----------|-------|----------------|
| Server source | 9 | ~450 |
| Frontend source | 3 | ~350 |
| Test files | 9 | ~700 |
| Configuration | 5 | ~60 |
| Documentation | 2 | ~200 |
| **Total** | **28** | **~1,955** |

## Related Documentation

- [Modules](modules.md)
- [Interfaces](interfaces.md)
- [Components](../architecture/components.md)
