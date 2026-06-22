# Security Patterns

## Security Controls Present

### 1. Helmet.js (Security Headers)
**Location:** `server/app.js` line 13  
**Configuration:** `helmet({ contentSecurityPolicy: false })`

Helmet sets the following headers:
- X-Content-Type-Options: nosniff
- X-Frame-Options: SAMEORIGIN
- X-XSS-Protection: 0 (disabled, as modern browsers handle this)
- Strict-Transport-Security (HSTS)
- X-Download-Options: noopen
- X-Permitted-Cross-Domain-Policies: none
- Referrer-Policy: no-referrer

**Note:** Content Security Policy is explicitly disabled (`contentSecurityPolicy: false`), which reduces protection against XSS attacks.

### 2. CORS Configuration
**Location:** `server/app.js` line 14  
**Configuration:** `cors()` (default — allows all origins)

**Risk:** Default CORS configuration allows requests from any origin. In production, this should be restricted to known frontends.

### 3. Input Validation
**Location:** Controller functions  
**Pattern:** Basic presence checks for required fields

- `cryptoController`: Validates `text` and `encrypted` presence
- `usersController`: Validates `name` and `email` presence

**Gaps:**
- No input length validation
- No input sanitization/escaping
- No email format validation
- No type coercion protection

### 4. Error Information Disclosure
**Location:** `server/middleware/errorHandler.js`  
**Pattern:** Stack traces only in development mode

```javascript
...(process.env.NODE_ENV === 'development' && { stack: err.stack })
```

This prevents stack trace leakage in production.

## Security Concerns

### 1. Weak Cryptographic Practices — High
- `crypto.createCipher()` uses password-based key derivation with no explicit IV
- No salt randomization (same password always produces same key)
- AES-192-CBC with a static secret from environment variable
- **Fix:** Use `crypto.scryptSync()` with random salt and `crypto.createCipheriv()` with random IV

### 2. Hardcoded Secret in .env — Medium
- `APP_SECRET=my-super-secret-key-change-in-prod` in `.env` file
- `.env` is in `.gitignore` (good), but the default value is weak
- No secret rotation mechanism

### 3. No Authentication/Authorization — Medium
- All API endpoints are publicly accessible
- No JWT, session, or API key validation
- Any client can create, modify, or delete users
- **Context:** Acceptable for a demo/testbed application

### 4. No Rate Limiting — Low
- No request rate limiting on any endpoint
- Crypto endpoints could be abused for resource exhaustion

### 5. 1024-bit RSA Keys — Medium
- `opensslController.js` generates 1024-bit RSA keys by default
- Below modern security recommendations (2048-bit minimum)
- OpenSSL 3.5 (Node 24) rejects these in TLS contexts

### 6. No HTTPS
- Server listens on plain HTTP
- No TLS configuration present
- Expected to run behind a reverse proxy in production

## Security Best Practices Followed

- ✅ Environment-based configuration (dotenv)
- ✅ Security headers via Helmet
- ✅ Error details hidden in production
- ✅ .env excluded from version control
- ✅ Dependencies have no known critical vulnerabilities (at time of analysis)
- ✅ No eval() or dynamic code execution
- ✅ No SQL injection risk (no database)

## Related Documentation

- [Error Handling](../behavior/error-handling.md)
- [Patterns](../architecture/patterns.md)
- [Tech Debt](tech-debt.md)
