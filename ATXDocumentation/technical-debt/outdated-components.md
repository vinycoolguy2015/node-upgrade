# Outdated Components

## Runtime Environment

### Node.js 20 — Severity: High

| Attribute | Value |
|-----------|-------|
| Current Version | Node.js 20 (locked via `"engines": {"node": "=20"}`) |
| LTS Status | Active LTS (maintenance until April 2026) |
| Recommended Target | Node.js 24 (Current) or Node.js 22 (LTS) |
| Blocking Issues | 8 hard API removals in Node 24, 3 deprecation warnings |

Node.js 20 is approaching end of maintenance. The strict `=20` engine lock prevents running on any other version.

## Removed APIs (Node.js 24)

### crypto.createCipher / crypto.createDecipher — Severity: High
- **Deprecation**: DEP0106 (since Node 10)
- **Status on Node 24**: Completely removed (undefined)
- **Location**: `server/controllers/cryptoController.js` lines 28, 42
- **Error**: `TypeError: crypto.createCipher is not a function`
- **Fix**: Replace with `crypto.createCipheriv()` / `crypto.createDecipheriv()` using `crypto.scryptSync()` for key derivation and explicit IV

### util.isString, isNumber, isNull, isObject, isBoolean, isDate — Severity: High
- **Deprecation**: DEP0003 (since Node 4)
- **Status on Node 24**: Completely removed (undefined)
- **Location**: `server/controllers/utilsController.js` lines 38-43
- **Error**: `TypeError: util.isString is not a function`
- **Fix**: Replace with native JavaScript equivalents (`typeof`, `===`, `instanceof`)

## Deprecated APIs (Still Functional on Node 24)

### Built-in punycode module — Severity: Medium
- **Deprecation**: DEP0040 (since Node 7)
- **Status on Node 24**: Deprecated with runtime warning (not yet removed)
- **Location**: `server/controllers/legacyController.js` line 30
- **Fix**: Install `punycode` npm package and use `require('punycode/')`

### url.parse() — Severity: Medium
- **Deprecation**: DEP0169 (runtime-deprecated Node 22)
- **Status on Node 24**: Deprecated with runtime warning
- **Location**: `server/controllers/legacyController.js` line 56
- **Fix**: Replace with `new URL()` (WHATWG URL API)

### new Buffer() constructor — Severity: Medium
- **Deprecation**: DEP0005 (since Node 6)
- **Status on Node 24**: Deprecated with warning (throws in `--throw-deprecation` mode)
- **Location**: `server/controllers/legacyController.js` line 82
- **Fix**: Replace with `Buffer.from()`, `Buffer.alloc()`, or `Buffer.allocUnsafe()`

## Outdated Dependencies

### Express 4.18.2 — Severity: Low
- **Current**: 4.18.2
- **Latest**: 5.x (major version with breaking changes)
- **Impact**: Missing async error handling, modern features
- **Note**: Express 4 is still maintained; upgrade is optional

### uuid 9.0.1 — Severity: Low
- **Current**: 9.0.1
- **Latest**: 10.x+
- **Alternative**: `crypto.randomUUID()` (built-in since Node 19)
- **Impact**: Minimal — current version works fine

## OpenSSL 3.5 Restrictions (Node 24)

### 1024-bit RSA Keys — Severity: Medium
- **Issue**: OpenSSL 3.5 in Node 24 sets security level 2, rejecting RSA < 2048 bits in TLS contexts
- **Location**: `server/controllers/opensslController.js`
- **Impact**: Key generation still works, but TLS handshakes with weak keys fail
- **Fix**: Use minimum 2048-bit modulus for all RSA key operations

## Related Documentation

- [Summary](summary.md)
- [Remediation Plan](remediation-plan.md)
- [Dependencies](../architecture/dependencies.md)
