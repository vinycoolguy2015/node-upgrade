# Project Overview — node-upgrade-testbed

## Purpose

`node-upgrade-testbed` is a demonstration application that serves as a validation testbed for upgrading from Node.js 20 to Node.js 22/24. It intentionally uses deprecated and removed Node.js APIs to simulate real-world upgrade challenges.

## Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Runtime | Node.js | 20 (locked) |
| Server Framework | Express | 4.18.2 |
| Security Headers | Helmet | 7.1.0 |
| CORS | cors | 2.8.5 |
| Logging | Morgan | 1.10.0 |
| ID Generation | uuid | 9.0.1 |
| Environment Config | dotenv | 16.4.5 |
| Testing | Jest | 29.7.0 |
| HTTP Testing | Supertest | 6.3.4 |
| Dev Server | Nodemon | 3.1.4 |
| Frontend | Vanilla JavaScript | ES6+ |

## Application Scope

- **Backend**: RESTful API with CRUD operations for users, cryptographic operations, utility demonstrations, and legacy API usage
- **Frontend**: Single-page application with client-side view routing
- **Data Store**: In-memory array (no database)
- **Authentication**: None (demo application)
- **Deployment**: Standalone Node.js server with static file serving

## Key Characteristics

1. **No build step** — Frontend is plain JS/HTML/CSS served as static files
2. **No database** — In-memory data store for simplicity
3. **No CI/CD** — No pipeline configuration present
4. **No containerization** — No Dockerfile or docker-compose
5. **Version-aware testing** — Tests adapt assertions based on Node.js version
6. **Intentional deprecation usage** — Core feature of the testbed

## Node.js 24 Upgrade Analysis

The steering context specifically requests analysis of the application's upgrade path to Node.js 24. Key findings:

### Hard Failures on Node.js 24
1. **`crypto.createCipher()`/`crypto.createDecipher()`** — Completely removed. The encrypt/decrypt endpoints will throw `TypeError: crypto.createCipher is not a function`.
2. **`util.isString()`/`isNumber()`/`isNull()`/`isObject()`/`isBoolean()`/`isDate()`** — Completely removed. The type-check endpoint will throw `TypeError`.

### Deprecation Warnings on Node.js 24 (Still Functional)
3. **`require('punycode')`** — Emits deprecation warning but still works
4. **`url.parse()`** — Emits deprecation warning but still works
5. **`new Buffer()`** — Emits deprecation warning but still works

### OpenSSL 3.5 Restrictions on Node.js 24
6. **1024-bit RSA keys** — Key generation still works, but TLS handshakes with sub-2048-bit keys are rejected

## Related Documentation

- [Technical Debt Report](technical-debt-report.md)
- [System Overview](architecture/system-overview.md)
- [Migration Planning](migration/component-order.md)
