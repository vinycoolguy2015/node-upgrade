# Technical Debt Summary

## Overview

The `node-upgrade-testbed` application contains deliberate technical debt as part of its design purpose — demonstrating Node.js upgrade breakages. However, the patterns it exhibits represent real-world technical debt categories that require remediation before a production deployment on Node.js 22 or 24.

## Debt Categories

### 1. Runtime and API Deprecations (High Severity)

| Item | File | Node 24 Status | Impact |
|------|------|---------------|--------|
| `crypto.createCipher()` | cryptoController.js:28 | **Removed** | Hard failure — encrypt endpoint broken |
| `crypto.createDecipher()` | cryptoController.js:42 | **Removed** | Hard failure — decrypt endpoint broken |
| `util.isString()` | utilsController.js:38 | **Removed** | Hard failure — type-check endpoint broken |
| `util.isNumber()` | utilsController.js:39 | **Removed** | Hard failure — type-check endpoint broken |
| `util.isNull()` | utilsController.js:40 | **Removed** | Hard failure — type-check endpoint broken |
| `util.isObject()` | utilsController.js:41 | **Removed** | Hard failure — type-check endpoint broken |
| `util.isBoolean()` | utilsController.js:42 | **Removed** | Hard failure — type-check endpoint broken |
| `util.isDate()` | utilsController.js:43 | **Removed** | Hard failure — type-check endpoint broken |

### 2. Deprecated APIs (Medium Severity)

| Item | File | Node 24 Status | Impact |
|------|------|---------------|--------|
| `require('punycode')` | legacyController.js:30 | Deprecated (warning) | Future removal risk |
| `url.parse()` | legacyController.js:56 | Deprecated (warning) | Future removal risk |
| `new Buffer()` | legacyController.js:82 | Deprecated (warning) | Throws in strict mode |

### 3. Cryptographic Weakness (Medium Severity)

| Item | File | Issue |
|------|------|-------|
| Password-based key derivation | cryptoController.js | No explicit IV, weak key derivation |
| 1024-bit RSA keys | opensslController.js | Below OpenSSL 3.5 TLS minimum |

### 4. Architectural Debt (Low Severity)

| Item | Impact |
|------|--------|
| In-memory data store | Data lost on restart |
| No authentication/authorization | Open endpoints |
| No input sanitization | Potential injection vectors |
| Shared mutable state | Concurrency risks under load |
| No structured logging | Difficult to monitor in production |

## Metrics

- **Total deprecated API usages**: 11
- **Hard failures on Node 24**: 8 (2 crypto + 6 util methods)
- **Deprecation warnings on Node 24**: 3 (punycode, url.parse, Buffer)
- **Files requiring changes for Node 24**: 3 controllers
- **Test coverage for upgrade scenarios**: Good (dedicated upgrade test suite)

## Related Documentation

- [Outdated Components](outdated-components.md)
- [Maintenance Burden](maintenance-burden.md)
- [Remediation Plan](remediation-plan.md)
- [Technical Debt Report](../technical-debt-report.md)
