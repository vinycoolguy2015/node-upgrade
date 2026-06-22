# Modules

## Module Organization

The application uses CommonJS modules organized by concern:

### Server Modules

| Module | Path | Dependencies | Exports |
|--------|------|-------------|---------|
| Entry | `server/index.js` | dotenv, ./app | server (HTTP) |
| App | `server/app.js` | express, cors, helmet, morgan, path, ./routes/api, ./middleware/errorHandler | app (Express) |
| Router | `server/routes/api.js` | express, all controllers | router |
| Users | `server/controllers/usersController.js` | uuid | getAll, getById, create, update, remove |
| Crypto | `server/controllers/cryptoController.js` | crypto | encrypt, decrypt |
| Utils | `server/controllers/utilsController.js` | util | typeCheck |
| Legacy | `server/controllers/legacyController.js` | url, punycode | punycodeCheck, urlParseCheck, bufferConstructorCheck |
| OpenSSL | `server/controllers/opensslController.js` | crypto | generateWeakKey, signWithWeakKey, opensslInfo |
| Error | `server/middleware/errorHandler.js` | (none) | errorHandler |

### Frontend Modules

| Module | Path | Type | Description |
|--------|------|------|-------------|
| SPA Client | `public/app.js` | IIFE (browser) | View routing, API calls, DOM manipulation |
| HTML Shell | `public/index.html` | HTML | Structure and navigation |
| Styles | `public/styles.css` | CSS | Visual presentation |

### Test Modules

| Module | Path | Dependencies |
|--------|------|-------------|
| Crypto Unit | `tests/unit/cryptoController.test.js` | jest, supertest, ../../server/app |
| Legacy Unit | `tests/unit/legacyController.test.js` | jest, supertest, ../../server/app |
| OpenSSL Unit | `tests/unit/opensslController.test.js` | jest, supertest, ../../server/app |
| Users Unit | `tests/unit/usersController.test.js` | jest, supertest, ../../server/app |
| Utils Unit | `tests/unit/utilsController.test.js` | jest, supertest, ../../server/app |
| API Integration | `tests/integration/api.test.js` | jest, supertest, ../../server/app |
| Legacy Integration | `tests/integration/legacy-api.test.js` | jest, supertest, ../../server/app |
| OpenSSL Integration | `tests/integration/openssl.test.js` | jest, supertest, ../../server/app |
| Upgrade Compat | `tests/upgrade/node-compatibility.test.js` | jest, supertest, crypto, util, ../../server/app |

## Module Load Order (Server Start)

1. `dotenv.config()` — loads .env
2. `require('./app')` — triggers app.js
3. `require('express')`, `require('cors')`, `require('helmet')`, `require('morgan')` — npm packages
4. `require('./routes/api')` — triggers router
5. All controller `require()` calls — loads business logic
6. `require('./middleware/errorHandler')` — loads error handler
7. `app.listen()` — starts server

## Related Documentation

- [Program Structure](program-structure.md)
- [Interfaces](interfaces.md)
- [Dependencies](../architecture/dependencies.md)
