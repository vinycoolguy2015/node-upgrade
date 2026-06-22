# Component Migration Order

## Recommended Upgrade Sequence (Node 20 → Node 24)

Migration should proceed in dependency order, fixing leaf components first:

### Wave 1: Configuration (No Code Dependencies)
1. **package.json** — Update `"engines": {"node": "=20"}` → `">=24"`
2. **.env** — No changes needed (version-agnostic)

### Wave 2: Critical Fixes (Hard Failures)

Order within this wave does not matter — each controller is independent.

3. **server/controllers/cryptoController.js**
   - Replace `crypto.createCipher()` → `crypto.createCipheriv()`
   - Replace `crypto.createDecipher()` → `crypto.createDecipheriv()`
   - Add key derivation via `crypto.scryptSync()`
   - Add IV generation via `crypto.randomBytes()`

4. **server/controllers/utilsController.js**
   - Replace `util.isString(x)` → `typeof x === 'string'`
   - Replace `util.isNumber(x)` → `typeof x === 'number'`
   - Replace `util.isNull(x)` → `x === null`
   - Replace `util.isObject(x)` → `x !== null && typeof x === 'object'`
   - Replace `util.isBoolean(x)` → `typeof x === 'boolean'`
   - Replace `util.isDate(x)` → `x instanceof Date`
   - Keep `util.isArray(x)` or replace with `Array.isArray(x)`

### Wave 3: Deprecation Fixes

5. **server/controllers/legacyController.js**
   - Replace `require('punycode')` → `require('punycode/')` (after `npm install punycode`)
   - Replace `url.parse()` → `new URL()`
   - Replace `new Buffer(text)` → `Buffer.from(text, 'utf8')`

6. **server/controllers/opensslController.js**
   - Change default key size from 1024 to 2048 bits
   - Update `signWithWeakKey` to use 2048-bit keys

### Wave 4: Test Updates

7. **tests/upgrade/node-compatibility.test.js**
   - Update `[NODE-24-ONLY]` assertions to match new behavior
   - Verify `[NODE-24-SAFE]` tests still pass

8. **tests/unit/*.test.js**
   - Update unit test assertions to match new implementations

9. **tests/integration/*.test.js**
   - Verify integration tests pass with updated controllers

### Wave 5: Optional Improvements

10. **package.json** — Consider upgrading Express to 5.x
11. **server/controllers/usersController.js** — Consider replacing `uuid` with `crypto.randomUUID()`

## Dependency Constraints

```
Wave 1 (config) → Wave 2 (critical) → Wave 3 (deprecations) → Wave 4 (tests) → Wave 5 (optional)
         │                                                             ▲
         └─────────────────────────────────────────────────────────────┘
         Tests depend on all code changes being complete
```

## Risk Assessment

| Wave | Risk Level | Rollback Strategy |
|------|-----------|-------------------|
| 1 | Low | Revert engines field |
| 2 | Medium | Revert controller files (breaks encrypt/decrypt API contract) |
| 3 | Low | Simple replacements, no API contract change |
| 4 | Low | Test changes only |
| 5 | Low | Optional, can defer |

## Related Documentation

- [Remediation Plan](../technical-debt/remediation-plan.md)
- [Test Specifications](test-specifications.md)
- [Validation Criteria](validation-criteria.md)
