# Dependencies

## External Runtime Dependencies

| Package | Version | Purpose | Status |
|---------|---------|---------|--------|
| express | 4.18.2 | HTTP server framework | Stable (Express 5 available) |
| cors | 2.8.5 | CORS middleware | Current |
| helmet | 7.1.0 | Security headers | Current |
| morgan | 1.10.0 | HTTP request logging | Current |
| uuid | 9.0.1 | UUID v4 generation | Current (v10+ available) |
| dotenv | 16.4.5 | .env file loading | Current |

## External Dev Dependencies

| Package | Version | Purpose | Status |
|---------|---------|---------|--------|
| jest | 29.7.0 | Test framework | Current |
| supertest | 6.3.4 | HTTP assertion library | Current |
| nodemon | 3.1.4 | Development auto-reload | Current |

## Node.js Built-in Module Usage

| Module | Usage Location | Status on Node 24 |
|--------|---------------|-------------------|
| `crypto` | cryptoController.js, opensslController.js | Partial — `createCipher`/`createDecipher` removed |
| `util` | utilsController.js | Partial — `isString`, `isNumber`, etc. removed |
| `url` | legacyController.js | `url.parse()` deprecated (still works) |
| `punycode` | legacyController.js | Deprecated (still works, warning only) |
| `path` | app.js | Stable |
| `process` | index.js, multiple controllers | Stable |

## Internal Component Dependencies

```
server/index.js
  └── server/app.js
        ├── server/routes/api.js
        │     ├── server/controllers/usersController.js
        │     │     └── uuid (npm)
        │     ├── server/controllers/cryptoController.js
        │     │     └── crypto (built-in)
        │     ├── server/controllers/utilsController.js
        │     │     └── util (built-in)
        │     ├── server/controllers/legacyController.js
        │     │     ├── url (built-in)
        │     │     └── punycode (built-in, deprecated)
        │     └── server/controllers/opensslController.js
        │           └── crypto (built-in)
        ├── server/middleware/errorHandler.js
        ├── express (npm)
        ├── cors (npm)
        ├── helmet (npm)
        ├── morgan (npm)
        └── path (built-in)
```

## Dependency Risk Assessment

### High Risk
- **Node.js 20 runtime** — Approaching end of maintenance. Must upgrade to Node 22 or 24.
- **crypto.createCipher API** — Removed in Node 24. Hard failure.
- **util.is* APIs** — Removed in Node 24. Hard failure.

### Medium Risk
- **Built-in punycode** — Deprecated, will be removed in future Node versions
- **url.parse()** — Deprecated, will be removed in future Node versions
- **Buffer constructor** — Deprecated, throws in strict mode

### Low Risk
- **Express 4.18.2** — Stable but Express 5 is available with async error handling
- **uuid 9.0.1** — v10+ available with native `crypto.randomUUID` as alternative

## Related Documentation

- [System Overview](system-overview.md)
- [Outdated Components](../technical-debt/outdated-components.md)
- [Dependency Analysis](../analysis/dependency-analysis.md)
