> ⚠️ **Early Access**: Behavior documentation is in early access. Please review critically.

# Error Handling

## Global Error Handler — `server/middleware/errorHandler.js`

The application uses a single Express error-handling middleware as a catch-all:

```javascript
(err, req, res, next) => {
  status  = err.status || err.statusCode || 500
  message = err.message || 'Internal Server Error'
  // Log to console, return JSON error response
  // Include stack trace only in development
}
```

**Behavior:**
- Extracts status from `err.status` or `err.statusCode`, defaults to 500
- Uses `err.message` or generic "Internal Server Error"
- Logs formatted error: `[ERROR] METHOD /path — status: message`
- Returns JSON: `{ success: false, error: message, stack?: ... }`
- Stack trace included only when `NODE_ENV === 'development'`

## Controller-Level Error Handling

All controllers use **try/catch blocks** around their core logic:

### Pattern: Graceful Degradation with Upgrade Guidance
```javascript
try {
  // Attempt deprecated API call
} catch (err) {
  res.status(500).json({
    success: false,
    error: err.message,
    note: 'Explanation of why this failed and how to fix it'
  });
}
```

This pattern is used in:
- `cryptoController.encrypt` — catches TypeError when createCipher removed
- `cryptoController.decrypt` — catches TypeError when createDecipher removed
- `utilsController.typeCheck` — catches TypeError when util.is* methods removed
- `legacyController.punycodeCheck` — catches module-not-found error
- `legacyController.urlParseCheck` — catches TypeError when url.parse removed
- `legacyController.bufferConstructorCheck` — catches TypeError when Buffer constructor removed
- `opensslController.generateWeakKey` — catches OpenSSL errors
- `opensslController.signWithWeakKey` — catches crypto errors

### Input Validation Errors
Controllers return 400 status for missing required fields:
- `cryptoController.encrypt`: Missing `text` → 400
- `cryptoController.decrypt`: Missing `encrypted` → 400
- `usersController.create`: Missing `name` or `email` → 400

### Resource Not Found Errors
- `usersController.getById`: User not in array → 404
- `usersController.update`: User not in array → 404
- `usersController.remove`: User not in array → 404

## Error Response Format

All error responses follow a consistent JSON structure:
```json
{
  "success": false,
  "error": "Human-readable error message",
  "note": "Optional upgrade guidance (on deprecated API failures)",
  "stack": "Optional stack trace (development only, via global handler)"
}
```

## Unhandled Scenarios

- No request timeout handling
- No rate limiting
- No request size limits beyond Express defaults
- No circuit breaker pattern
- No retry logic
- No structured logging (uses console.error)

## Related Documentation

- [Business Logic](business-logic.md)
- [Security Patterns](../analysis/security-patterns.md)
- [Components](../architecture/components.md)
