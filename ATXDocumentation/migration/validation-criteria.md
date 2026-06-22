# Validation Criteria

## Success Criteria for Node.js 24 Migration

### Critical (Must Pass)

| # | Criterion | Validation Method |
|---|-----------|-------------------|
| 1 | Application starts on Node 24 without errors | `node server/index.js` exits cleanly, logs port |
| 2 | `GET /health` returns 200 | `curl http://localhost:3000/health` |
| 3 | `GET /api/version` shows Node 24.x | Check `node` field in response |
| 4 | `POST /api/crypto/encrypt` returns 200 | Send `{"text": "test"}`, expect success |
| 5 | `POST /api/crypto/decrypt` round-trips correctly | Encrypt then decrypt, verify original text |
| 6 | `GET /api/utils/type-check` returns 200 | Verify all type checks return correct booleans |
| 7 | `GET /api/users` returns user list | Verify 200 with seeded data |
| 8 | User CRUD operations work | Create, read, update, delete a user |
| 9 | `npm test` passes all tests | Zero test failures |
| 10 | No deprecation warnings on startup | Start with `--throw-deprecation` — no errors |

### Important (Should Pass)

| # | Criterion | Validation Method |
|---|-----------|-------------------|
| 11 | `GET /api/legacy/punycode` returns 200 | Punycode conversion works |
| 12 | `GET /api/legacy/url-parse` returns 200 | URL parsing works |
| 13 | `POST /api/legacy/buffer-constructor` returns 200 | Buffer creation works |
| 14 | `GET /api/openssl/info` shows OpenSSL 3.5.x | Verify version string |
| 15 | RSA 2048-bit key generation works | `GET /api/openssl/weak-key?bits=2048` |
| 16 | Frontend SPA loads and functions | Browser test — all views render |

### Optional (Nice to Have)

| # | Criterion | Validation Method |
|---|-----------|-------------------|
| 17 | `npm run test:strict` passes | No deprecation errors in strict mode |
| 18 | No npm audit vulnerabilities | `npm audit` returns 0 vulnerabilities |
| 19 | Express 5 upgrade complete | All endpoints work with Express 5 |

## Rollback Criteria

If any Critical criterion fails after migration:
1. Revert code changes in affected controller
2. Restore `"engines": {"node": "=20"}` in package.json
3. Investigate root cause before re-attempting

## Verification Script

```bash
#!/bin/bash
# Quick validation script after migration

echo "=== Starting server ==="
node server/index.js &
SERVER_PID=$!
sleep 2

echo "=== Health check ==="
curl -s http://localhost:3000/health | grep '"status":"ok"'

echo "=== Version check ==="
curl -s http://localhost:3000/api/version | grep '"node":"v24'

echo "=== Crypto encrypt ==="
curl -s -X POST http://localhost:3000/api/crypto/encrypt \
  -H 'Content-Type: application/json' \
  -d '{"text":"hello"}' | grep '"success":true'

echo "=== Type check ==="
curl -s http://localhost:3000/api/utils/type-check | grep '"success":true'

echo "=== Users ==="
curl -s http://localhost:3000/api/users | grep '"success":true'

kill $SERVER_PID
echo "=== Running tests ==="
npm test
```

## Related Documentation

- [Test Specifications](test-specifications.md)
- [Component Order](component-order.md)
- [Remediation Plan](../technical-debt/remediation-plan.md)
