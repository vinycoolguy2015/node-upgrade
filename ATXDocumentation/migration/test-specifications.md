# Test Specifications

## Existing Test Suite

The project includes a well-structured test suite designed for upgrade validation:

### Unit Tests (tests/unit/)

| Test File | Tests | Coverage |
|-----------|-------|----------|
| cryptoController.test.js | Encrypt/decrypt with valid/invalid input, Node version behavior | cryptoController.js |
| legacyController.test.js | Punycode, url.parse, Buffer constructor tests | legacyController.js |
| opensslController.test.js | Key generation, signing, OpenSSL info | opensslController.js |
| usersController.test.js | CRUD operations, validation, not-found cases | usersController.js |
| utilsController.test.js | Type-check endpoint, Node version behavior | utilsController.js |

### Integration Tests (tests/integration/)

| Test File | Tests | Coverage |
|-----------|-------|----------|
| api.test.js | Full HTTP request/response cycle for user endpoints | Users API |
| legacy-api.test.js | HTTP tests for legacy endpoints | Legacy API |
| openssl.test.js | HTTP tests for OpenSSL endpoints | OpenSSL API |

### Upgrade Tests (tests/upgrade/)

| Test File | Tests | Coverage |
|-----------|-------|----------|
| node-compatibility.test.js | Version-aware compatibility assertions | All breaking changes |

## Post-Migration Test Requirements

After migrating to Node 24, the following test assertions must hold:

### Must Pass (Unchanged)
- All `[NODE-24-SAFE]` tests in node-compatibility.test.js
- `GET /health` returns 200 with status "ok"
- `GET /api/users` returns 200 with user array
- `GET /api/version` returns current Node version
- `GET /api/openssl/info` returns OpenSSL version
- `crypto.createCipheriv` round-trip works
- `typeof` replacements correctly identify types

### Must Be Updated
- `[NODE-24-ONLY]` tests — assertions must change from expecting the old API to exist, to testing the new implementation
- `POST /api/crypto/encrypt` — must return 200 with new IV-based encryption
- `POST /api/crypto/decrypt` — must return 200 with IV-based decryption
- `GET /api/utils/type-check` — must return 200 using native type checks

### New Tests Needed
- Verify `crypto.createCipheriv` encrypt/decrypt round-trip via API
- Verify IV is prepended/extracted correctly
- Verify `Buffer.from()` produces same output as old `new Buffer()`
- Verify `new URL()` parses same components as `url.parse()`
- Verify punycode npm package produces same results as built-in

## Test Execution Commands

```bash
# Run all tests
npm test

# Run only unit tests
npm run test:unit

# Run only integration tests
npm run test:integration

# Run upgrade validation tests
npm run test:upgrade

# Run with strict deprecation warnings (throws on deprecated API use)
npm run test:strict
```

## Related Documentation

- [Validation Criteria](validation-criteria.md)
- [Component Order](component-order.md)
