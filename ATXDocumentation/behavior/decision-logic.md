> ⚠️ **Early Access**: Behavior documentation is in early access. Please review critically.

# Decision Logic

## Controller-Level Decision Points

### usersController.js

| Decision Point | Condition | True Path | False Path |
|---------------|-----------|-----------|------------|
| Create validation | `!name \|\| !email` | 400 error response | Continue to create |
| Get by ID lookup | `users.find(u => u.id === id)` returns undefined | 404 error | Return user |
| Update lookup | `users.findIndex(u => u.id === id) === -1` | 404 error | Merge and return |
| Delete lookup | `users.findIndex(u => u.id === id) === -1` | 404 error | Splice and return |

### cryptoController.js

| Decision Point | Condition | True Path | False Path |
|---------------|-----------|-----------|------------|
| Encrypt validation | `!text` | 400 error | Proceed with encryption |
| Decrypt validation | `!encrypted` | 400 error | Proceed with decryption |
| Runtime error | try/catch catches TypeError | 500 with upgrade note | Return encrypted/decrypted data |

### utilsController.js

| Decision Point | Condition | True Path | False Path |
|---------------|-----------|-----------|------------|
| Runtime error | try/catch catches TypeError (Node 24) | 500 with upgrade note | Return type-check results |

### legacyController.js

| Decision Point | Condition | True Path | False Path |
|---------------|-----------|-----------|------------|
| Punycode load | try/catch around `require('punycode')` | Return conversion results | 500 with module removal note |
| URL parse | try/catch around `url.parse()` | Return parsed components | 500 with removal note |
| Buffer create | try/catch around `new Buffer()` | Return buffer representations | 500 with deprecation note |
| URL input | `req.query.url` exists | Use provided URL | Use default URL |
| Buffer input | `req.body.text` exists | Use provided text | Use default "Hello Node upgrade!" |

### opensslController.js

| Decision Point | Condition | True Path | False Path |
|---------------|-----------|-----------|------------|
| Key bits param | `req.query.bits` present | Parse as int | Default to 1024 |
| Weak key warning | `modulusLength < 2048 && nodeMajor >= 24` | Include warning message | Set warning to null |
| OpenSSL info level | `nodeMajor >= 24` | Report "security level 2" / min 2048 bits | Report "security level 1" / min 1024 bits |

### errorHandler.js (middleware)

| Decision Point | Condition | True Path | False Path |
|---------------|-----------|-----------|------------|
| Status code | `err.status \|\| err.statusCode` exists | Use error's status | Default to 500 |
| Stack trace | `NODE_ENV === 'development'` | Include `stack` in response | Omit stack |

## Frontend Decision Points (public/app.js)

| Decision Point | Condition | True Path | False Path |
|---------------|-----------|-----------|------------|
| Version badge color | `major < 20` | Red (error) | Check next |
| Version badge color | `major === 20` | Default (green) | Yellow (warn) |
| Compatibility banner | `major >= 22` | Show warning about removed APIs | Show "all features operational" |
| Add user validation | `!name \|\| !email` | Alert and abort | Call POST /api/users |

## Related Documentation

- [Business Logic](business-logic.md)
- [Workflows](workflows.md)
- [Error Handling](error-handling.md)
