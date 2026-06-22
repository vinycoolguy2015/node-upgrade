# Tech Debt Assessment

## Summary

Total technical debt items identified: 14

| Severity | Count | Category |
|----------|-------|----------|
| High | 3 | Runtime/API removals |
| Medium | 5 | Deprecations, crypto weaknesses |
| Low | 6 | Framework versions, architectural gaps |

## High Severity

### TD-1: Node.js 20 Runtime Lock
- **Type:** Runtime EOL risk
- **Location:** `package.json` → `"engines": {"node": "=20"}`
- **Impact:** Cannot upgrade Node.js without changing configuration
- **Remediation:** Change to `">=20"` or `">=24"`

### TD-2: crypto.createCipher/createDecipher Removed
- **Type:** Removed API
- **Location:** `server/controllers/cryptoController.js` lines 28, 42
- **Impact:** Hard runtime failure on Node 24 — encrypt/decrypt endpoints broken
- **Remediation:** Replace with `crypto.createCipheriv()`/`crypto.createDecipheriv()`

### TD-3: util.is*() Methods Removed
- **Type:** Removed API
- **Location:** `server/controllers/utilsController.js` lines 38-43
- **Impact:** Hard runtime failure on Node 24 — type-check endpoint broken
- **Remediation:** Replace with native JavaScript equivalents

## Medium Severity

### TD-4: Built-in punycode Module Deprecated
- **Location:** `server/controllers/legacyController.js` line 30
- **Remediation:** Install `punycode` npm package

### TD-5: url.parse() Deprecated
- **Location:** `server/controllers/legacyController.js` line 56
- **Remediation:** Replace with `new URL()`

### TD-6: Buffer Constructor Deprecated
- **Location:** `server/controllers/legacyController.js` line 82
- **Remediation:** Replace with `Buffer.from()`

### TD-7: Weak Cryptographic Practices
- **Location:** `cryptoController.js` — no IV, weak key derivation
- **Remediation:** Use scryptSync + randomBytes for key/IV

### TD-8: Sub-2048-bit RSA Keys
- **Location:** `opensslController.js` — default 1024-bit
- **Remediation:** Use 2048-bit minimum

## Low Severity

### TD-9: Express 4.x (5.x Available)
- **Remediation:** Evaluate Express 5 migration when stable

### TD-10: No Authentication
- **Remediation:** Add JWT or session-based auth if moving to production

### TD-11: In-Memory Data Store
- **Remediation:** Add database persistence layer

### TD-12: No Structured Logging
- **Remediation:** Replace console.error with pino/winston

### TD-13: CSP Disabled
- **Remediation:** Configure proper Content Security Policy

### TD-14: Default CORS (All Origins)
- **Remediation:** Restrict to known frontend origins

## Related Documentation

- [Technical Debt Report](../technical-debt-report.md)
- [Outdated Components](../technical-debt/outdated-components.md)
- [Security Patterns](security-patterns.md)
