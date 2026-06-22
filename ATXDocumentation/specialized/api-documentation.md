# Specialized: API Documentation

## REST API Details

This application exposes a REST API at `/api/*` with JSON request/response bodies.

### Authentication
None. All endpoints are publicly accessible.

### Content Type
- Request: `application/json`
- Response: `application/json`

### Base Response Format
All responses follow the envelope pattern:
```json
{
  "success": true|false,
  "data": {},
  "error": "string (on failure)",
  "note": "string (optional context)"
}
```

### Example Request/Response Pairs

#### Create User
```
POST /api/users
Content-Type: application/json

{"name": "Dave", "email": "dave@example.com", "role": "user"}
```
```json
HTTP/1.1 201 Created
{
  "success": true,
  "data": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "name": "Dave",
    "email": "dave@example.com",
    "role": "user"
  }
}
```

#### Encrypt Text
```
POST /api/crypto/encrypt
Content-Type: application/json

{"text": "secret message"}
```
```json
HTTP/1.1 200 OK
{
  "success": true,
  "data": {
    "encrypted": "a3f2b1c4d5e6..."
  }
}
```

#### Error Response (Node 24)
```json
HTTP/1.1 500 Internal Server Error
{
  "success": false,
  "error": "crypto.createCipher is not a function",
  "note": "crypto.createCipher removed in Node 24. Fix: use crypto.createCipheriv() with an explicit key and IV."
}
```

### Rate Limits
None configured.

### CORS
All origins allowed (default cors() configuration).

## Related Documentation

- [API Reference](../reference/api-reference.md)
- [Data Models](../reference/data-models.md)
