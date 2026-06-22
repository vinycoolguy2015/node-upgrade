# Dependency Analysis

## External Dependency Graph

```
node-upgrade-testbed
├── PRODUCTION
│   ├── express@4.18.2
│   │   └── (50+ transitive deps: body-parser, path-to-regexp, etc.)
│   ├── cors@2.8.5
│   │   └── object-assign, vary
│   ├── helmet@7.1.0
│   │   └── (zero runtime deps)
│   ├── morgan@1.10.0
│   │   └── basic-auth, on-finished, on-headers, depd
│   ├── uuid@9.0.1
│   │   └── (zero runtime deps)
│   └── dotenv@16.4.5
│       └── (zero runtime deps)
├── DEV
│   ├── jest@29.7.0
│   │   └── (large transitive tree: babel, istanbul, etc.)
│   ├── supertest@6.3.4
│   │   └── superagent, methods
│   └── nodemon@3.1.4
│       └── chokidar, minimatch, pstree
└── BUILT-IN (Node.js)
    ├── crypto
    ├── util
    ├── url
    ├── path
    ├── process
    └── punycode (deprecated)
```

## Dependency Health

| Package | Version | Latest Major | Update Available | Risk |
|---------|---------|-------------|-----------------|------|
| express | 4.18.2 | 5.x | Major upgrade available | Low |
| cors | 2.8.5 | 2.8.5 | Current | None |
| helmet | 7.1.0 | 8.x | Major available | Low |
| morgan | 1.10.0 | 1.10.0 | Current | None |
| uuid | 9.0.1 | 11.x | Major available | Low |
| dotenv | 16.4.5 | 16.x | Current | None |
| jest | 29.7.0 | 30.x | Major available | Low |
| supertest | 6.3.4 | 7.x | Major available | Low |
| nodemon | 3.1.4 | 3.x | Current | None |

## Built-in Module Compatibility Matrix

| Module | Node 20 | Node 22 | Node 24 |
|--------|---------|---------|---------|
| crypto (core) | ✅ | ✅ | ✅ |
| crypto.createCipher | ✅ (deprecated) | ✅ (deprecated) | ❌ Removed |
| crypto.createDecipher | ✅ (deprecated) | ✅ (deprecated) | ❌ Removed |
| crypto.createCipheriv | ✅ | ✅ | ✅ |
| util (core) | ✅ | ✅ | ✅ |
| util.isString et al. | ✅ (deprecated) | ✅ (deprecated) | ❌ Removed |
| util.isArray | ✅ | ✅ | ✅ |
| url (core) | ✅ | ✅ | ✅ |
| url.parse() | ✅ (deprecated) | ⚠️ (runtime deprecated) | ⚠️ (deprecated, works) |
| punycode | ✅ (deprecated) | ⚠️ (deprecated) | ⚠️ (deprecated, works) |
| Buffer constructor | ✅ (deprecated) | ⚠️ (deprecated) | ⚠️ (deprecated, works) |
| path | ✅ | ✅ | ✅ |

## Internal Module Dependency Matrix

| Module | Depends On |
|--------|-----------|
| index.js | dotenv, app.js |
| app.js | express, cors, helmet, morgan, path, api.js, errorHandler.js |
| api.js | express, all 5 controllers |
| usersController | uuid |
| cryptoController | crypto (built-in) |
| utilsController | util (built-in) |
| legacyController | url (built-in), punycode (built-in) |
| opensslController | crypto (built-in) |
| errorHandler | (none) |

## Critical Path Dependencies

For Node 24 upgrade, the critical dependency path is:
```
api.js → cryptoController → crypto.createCipher (REMOVED)
api.js → utilsController → util.isString (REMOVED)
```

These two paths cause hard failures and must be fixed before the application can run on Node 24.

## Related Documentation

- [Dependencies](../architecture/dependencies.md)
- [Outdated Components](../technical-debt/outdated-components.md)
- [Code Metrics](code-metrics.md)
