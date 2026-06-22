# Node 20 → 24 Upgrade Guide

This document describes the breaking changes encountered during the Node 20 → 24 migration and the fixes applied.

---

## Completed Fixes

### 1. `crypto.createCipher` / `crypto.createDecipher` removed

**File:** `server/controllers/cryptoController.js`

**Why it breaks:** These methods were deprecated in Node 10 and fully removed in Node 22.  
They derived the encryption key/IV from a password internally with no way to control the IV — a known security weakness.

**Error on Node 22+:**
```
TypeError: crypto.createCipher is not a function
```

**Fix:** Replace with `crypto.createCipheriv` using an explicit key and IV.

```js
// BEFORE (Node 20 only)
const cipher = crypto.createCipher('aes-192-cbc', secret);

// AFTER (Node 20 + 22 + 24)
const key = crypto.scryptSync(secret, 'salt', 24);   // derive 192-bit key
const iv  = crypto.randomBytes(16);                   // random IV
const cipher = crypto.createCipheriv('aes-192-cbc', key, iv);
// Store the iv alongside the ciphertext (e.g., prepend as hex)
```

---

### 2. `util.isArray` / `util.isString` / `util.isNumber` / `util.isNull` / `util.isObject` removed

**File:** `server/controllers/utilsController.js`

**Why it breaks:** These were deprecated since Node v4 and removed in Node 22.

**Error on Node 22+:**
```
TypeError: util.isArray is not a function
```

**Fix:** Use native JS equivalents.

| Removed               | Replacement                    |
|-----------------------|--------------------------------|
| `util.isArray(x)`    | `Array.isArray(x)`             |
| `util.isString(x)`   | `typeof x === 'string'`        |
| `util.isNumber(x)`   | `typeof x === 'number'`        |
| `util.isNull(x)`     | `x === null`                   |
| `util.isObject(x)`   | `x !== null && typeof x === 'object'` |

---

### 3. Built-in `punycode` module removed

**File:** `server/controllers/legacyController.js`

**Why it breaks:** The built-in `punycode` module was deprecated in Node 20 (`DEP0040`) and removed in Node 22.

**Error on Node 22+:**
```
Error: Cannot find module 'punycode'
```

**Fix:** Install and use the userland npm package instead.

```bash
npm install punycode
```

```js
// BEFORE (Node 20 only)
const punycode = require('punycode');

// AFTER (all versions)
const punycode = require('punycode/');  // userland package
```

---

### 4. `url.parse()` removed

**File:** `server/controllers/legacyController.js`

**Why it breaks:** `url.parse()` was runtime-deprecated in Node 22 (`DEP0169`) and removed in Node 24.

**Error on Node 24+:**
```
TypeError: url.parse is not a function
```

**Fix:** Replace with the WHATWG `URL` class.

```js
// BEFORE (Node 20/22 only)
const parsed = url.parse('https://example.com/path?foo=bar', true);
parsed.query.foo  // 'bar'

// AFTER (all versions)
const parsed = new URL('https://example.com/path?foo=bar');
parsed.searchParams.get('foo')  // 'bar'
```

---

### 5. `new Buffer()` constructor throws

**File:** `server/controllers/legacyController.js`

**Why it breaks:** The `Buffer()` constructor was deprecated since Node 6 (`DEP0005`) and throws `ERR_INVALID_ARG_TYPE` in Node 22+.

**Error on Node 22+:**
```
TypeError [ERR_INVALID_ARG_TYPE]: The "value" argument must not be of type string.
```

**Fix:** Use the safe static factory methods.

```js
// BEFORE (Node 20 only)
const buf = new Buffer('hello');
const empty = new Buffer(10);

// AFTER (all versions)
const buf   = Buffer.from('hello', 'utf8');   // from string
const empty = Buffer.alloc(10);               // zero-filled, safe
const fast  = Buffer.allocUnsafe(10);         // uninitialized, faster
```

---

### 6. OpenSSL 3.5 — RSA keys < 2048 bits refused (Node 24)

**File:** `server/controllers/opensslController.js`

**Why it breaks:** Node 24 ships with OpenSSL 3.5 which sets the default security level to 2. This is a hard cryptographic enforcement — not a deprecation warning.

**Error on Node 24+:**
```
Error: error:02000068:rsa routines::key size too small
code: ERR_OSSL_RSA_KEY_SIZE_TOO_SMALL
```

**Fix:** Regenerate all RSA keypairs with at least 2048-bit modulus.

```js
// BEFORE (Node 20/22 only)
crypto.generateKeyPairSync('rsa', { modulusLength: 1024 });

// AFTER (all versions)
crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
```

Also audit any **stored keys or certificates** — existing 1024-bit keys loaded from disk will also fail to use for signing/encryption on Node 24.

---

## Upgrade Verification Steps

```bash
# 1. Switch to Node 22 or 24 (e.g. via nvm)
nvm install 22
nvm use 22

# 2. Remove the engines restriction in package.json
#    Change: "node": "=20"
#    To:     "node": ">=20"

# 3. Reinstall dependencies
npm install

# 4. Run the upgrade test suite — shows exactly what is broken
npm run test:upgrade

# 5. Apply the fixes above

# 6. Run tests again — all should pass
npm test

# 7. Start the server and verify the UI
npm start
```

---

## Test Suite Summary

| Test file | Purpose |
|-----------|---------|
| `tests/unit/usersController.test.js` | Pure logic, no Node version dependency |
| `tests/unit/cryptoController.test.js` | Documents the crypto removal |
| `tests/unit/utilsController.test.js` | Documents the util removal |
| `tests/unit/legacyController.test.js` | Documents punycode / url.parse / Buffer removal |
| `tests/integration/api.test.js` | Full HTTP integration, version-aware |
| `tests/integration/legacy-api.test.js` | Integration tests for legacy API endpoints |
| `tests/upgrade/node-compatibility.test.js` | **Primary upgrade gate** — run before and after |

The `[NODE-20-ONLY]` tests in the upgrade suite will **fail on Node 22+** until you apply the fixes.  
The `[NODE-22-SAFE]` tests must pass on all versions.
