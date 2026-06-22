# Maintenance Burden

## High-Maintenance Areas

### 1. Crypto Controller (`server/controllers/cryptoController.js`)
**Burden Level:** High

- Uses `crypto.createCipher()`/`createDecipher()` which are removed in Node 24
- Password-based key derivation with no explicit IV (cryptographically weak)
- Requires complete rewrite of encryption logic for Node 24 compatibility
- Must handle backward compatibility with data encrypted by the old method
- Migration requires coordinated changes to encrypt AND decrypt (atomic pair)

### 2. Utils Controller (`server/controllers/utilsController.js`)
**Burden Level:** High

- 6 removed `util.is*()` method calls in a single endpoint
- Each must be replaced with a native JavaScript equivalent
- Test suite validates each method individually — tests must also be updated

### 3. Legacy Controller (`server/controllers/legacyController.js`)
**Burden Level:** Medium

- Three separate deprecated patterns in one controller
- Each pattern has a different deprecation timeline and fix strategy
- `punycode`: Requires new npm dependency
- `url.parse()`: Requires API shape change (WHATWG URL differs from legacy)
- `new Buffer()`: Simple drop-in replacement

### 4. Version-Locked Configuration
**Burden Level:** Medium

- `"engines": {"node": "=20"}` prevents any version flexibility
- Must be updated to a range (`>=20` or `>=24`) before upgrading
- `package-lock.json` may need regeneration on new Node version

## Low-Maintenance Areas

### Users Controller (`server/controllers/usersController.js`)
- No deprecated APIs used
- Clean, modern JavaScript
- No Node.js version dependencies

### OpenSSL Controller (`server/controllers/opensslController.js`)
- Already handles version detection gracefully
- Key generation works on all versions
- Only informational — no hard failures

### Express App Setup (`server/app.js`)
- Standard middleware configuration
- No deprecated patterns
- Compatible with all Node.js versions ≥ 18

### Error Handler (`server/middleware/errorHandler.js`)
- Simple, version-agnostic implementation
- No dependencies on deprecated APIs

## Test Maintenance

The test suite is well-structured for upgrade validation:
- `tests/upgrade/node-compatibility.test.js` — explicitly tests for API availability
- Tests are version-aware (detect Node version and adapt)
- However, test assertions for `[NODE-24-ONLY]` tests will fail on Node 24 by design

**After upgrading:** The `[NODE-24-ONLY]` test assertions must be updated or removed once the deprecated APIs are replaced.

## Related Documentation

- [Summary](summary.md)
- [Outdated Components](outdated-components.md)
- [Remediation Plan](remediation-plan.md)
