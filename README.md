# Node Upgrade Testbed

A mid-sized SPA + Express API application upgraded to **Node 24**.

## Stack

- **Backend:** Node.js 24, Express 5, Helmet, CORS, Morgan
- **Frontend:** Vanilla JS SPA (no build step)
- **Tests:** Jest 30, Supertest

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

## Project Structure

```
├── server/
│   ├── index.js              # Entry point
│   ├── app.js                # Express app setup
│   ├── routes/api.js         # API router
│   ├── controllers/
│   │   ├── usersController.js     # Stable CRUD
│   │   ├── cryptoController.js    # Uses createCipheriv/createDecipheriv
│   │   ├── utilsController.js     # Uses native JS type checks
│   │   ├── legacyController.js    # Uses userland punycode, WHATWG URL, Buffer.from
│   │   └── opensslController.js   # OpenSSL version info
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
├── UPGRADE.md                # Upgrade guide with completed fixes
└── package.json
```

## Upgrade Guide

See [UPGRADE.md](./UPGRADE.md) for details on the Node 20 → 24 migration that was performed.
