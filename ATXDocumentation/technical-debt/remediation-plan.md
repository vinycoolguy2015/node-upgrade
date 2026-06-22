# Remediation Plan

## Priority Order

Remediation should follow this order based on severity and dependency relationships:

---

### Phase 1: Critical — Remove Hard Failures (High Severity)

#### 1.1 Replace `crypto.createCipher`/`createDecipher`
**File:** `server/controllers/cryptoController.js`  
**Effort:** Medium complexity  

**Action:**
```javascript
// Replace createCipher with:
const key = crypto.scryptSync(SECRET, 'salt', 24);
const iv = crypto.randomBytes(16);
const cipher = crypto.createCipheriv('aes-192-cbc', key, iv);
// Prepend IV to ciphertext for decryption

// Replace createDecipher with:
const iv = Buffer.from(ciphertext.slice(0, 32), 'hex'); // extract IV
const key = crypto.scryptSync(SECRET, 'salt', 24);
const decipher = crypto.createDecipheriv('aes-192-cbc', key, iv);
```

**Considerations:**
- Data encrypted with the old method cannot be decrypted with the new method
- Consider a migration period if persistent encrypted data exists (not applicable here — in-memory only)

#### 1.2 Replace `util.is*()` Methods
**File:** `server/controllers/utilsController.js`  
**Effort:** Low complexity  

**Action:**
| Remove | Replace With |
|--------|-------------|
| `util.isArray(x)` | `Array.isArray(x)` |
| `util.isString(x)` | `typeof x === 'string'` |
| `util.isNumber(x)` | `typeof x === 'number'` |
| `util.isNull(x)` | `x === null` |
| `util.isObject(x)` | `x !== null && typeof x === 'object'` |
| `util.isBoolean(x)` | `typeof x === 'boolean'` |
| `util.isDate(x)` | `x instanceof Date` |

---

### Phase 2: Medium Priority — Address Deprecations

#### 2.1 Replace `require('punycode')`
**File:** `server/controllers/legacyController.js`  
**Effort:** Low complexity  

**Action:**
```bash
npm install punycode
```
```javascript
// Change: const punycode = require('punycode');
// To:     const punycode = require('punycode/');
```

#### 2.2 Replace `url.parse()`
**File:** `server/controllers/legacyController.js`  
**Effort:** Low complexity  

**Action:**
```javascript
// Change: const parsed = url.parse(testUrl, true);
// To:     const parsed = new URL(testUrl);
// Adjust property access: parsed.query → parsed.searchParams
```

#### 2.3 Replace `new Buffer()`
**File:** `server/controllers/legacyController.js`  
**Effort:** Low complexity  

**Action:**
```javascript
// Change: const buf = new Buffer(text);
// To:     const buf = Buffer.from(text, 'utf8');
```

#### 2.4 Update RSA Key Size
**File:** `server/controllers/opensslController.js`  
**Effort:** Low complexity  

**Action:**
- Change default modulus from 1024 to 2048 bits
- Update `signWithWeakKey` to use 2048-bit keys

---

### Phase 3: Configuration Updates

#### 3.1 Update Engine Constraint
**File:** `package.json`  

**Action:**
```json
// Change: "engines": {"node": "=20"}
// To:     "engines": {"node": ">=20"}
// Or:     "engines": {"node": ">=24"}
```

#### 3.2 Update Test Assertions
**Files:** `tests/upgrade/node-compatibility.test.js`, unit tests  

**Action:**
- Update `[NODE-24-ONLY]` tests to assert new behavior
- Ensure all tests pass on target Node version

---

### Phase 4: Optional Improvements (Low Severity)

#### 4.1 Upgrade Express to 5.x
- Evaluate breaking changes in Express 5
- Benefits: native async error handling, improved routing

#### 4.2 Replace uuid with crypto.randomUUID()
- Remove `uuid` dependency
- Use built-in `crypto.randomUUID()` (available since Node 19)

#### 4.3 Add Structured Logging
- Replace `console.error` with a logging library (pino, winston)

---

## Verification Steps

After each phase:
1. Run `npm run test:upgrade` to validate compatibility
2. Run `npm test` to validate full test suite
3. Start server and verify all endpoints respond correctly

## Related Documentation

- [Summary](summary.md)
- [Outdated Components](outdated-components.md)
- [Migration Component Order](../migration/component-order.md)
