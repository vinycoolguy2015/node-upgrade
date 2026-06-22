# Node Upgrade Testbed

A mid-sized SPA + Express API application designed to demonstrate and validate a **Node 20 → 22/24** upgrade.

## Stack

- **Backend:** Node.js 20, Express 4, Helmet, CORS, Morgan
- **Frontend:** Vanilla JS SPA (no build step)
- **Tests:** Jest 29, Supertest

## Quick Start

```bash
npm install
npm start
# → http://localhost:3000
```

## Running Tests

```bash
# All tests
npm test

# Unit tests only
npm run test:unit

# Integration tests only
npm run test:integration

# Upgrade compatibility gate (run before and after the upgrade)
npm run test:upgrade
```

## What Breaks on Node 22+

This app intentionally uses two APIs that were **removed in Node 22**:

| API | File | Error on Node 22+ |
|-----|------|-------------------|
| `crypto.createCipher()` | `server/controllers/cryptoController.js` | `TypeError: crypto.createCipher is not a function` |
| `crypto.createDecipher()` | `server/controllers/cryptoController.js` | `TypeError: crypto.createDecipher is not a function` |
| `util.isArray()` etc. | `server/controllers/utilsController.js` | `TypeError: util.isArray is not a function` |

## Project Structure

```
├── server/
│   ├── index.js              # Entry point
│   ├── app.js                # Express app setup
│   ├── routes/api.js         # API router
│   ├── controllers/
│   │   ├── usersController.js     # Stable CRUD
│   │   ├── cryptoController.js    # ⚠️  Breaks on Node 22+
│   │   └── utilsController.js     # ⚠️  Breaks on Node 22+
│   └── middleware/
│       └── errorHandler.js
├── public/
│   ├── index.html            # SPA shell
│   ├── styles.css
│   └── app.js                # SPA client
├── tests/
│   ├── unit/
│   ├── integration/
│   └── upgrade/              # ← Main upgrade validation suite
├── UPGRADE.md                # Step-by-step upgrade guide with fixes
└── package.json
```

## Upgrade Guide

See [UPGRADE.md](./UPGRADE.md) for the exact fixes needed to make this app run on Node 22/24.
