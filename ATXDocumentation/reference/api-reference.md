# API Reference

## Base URL
```
http://localhost:3000
```

## Health & Info

### GET /health
Returns server health status.

**Response:** `200 OK`
```json
{ "status": "ok", "nodeVersion": "v20.15.0", "uptime": 42.5, "timestamp": "2024-01-01T00:00:00.000Z" }
```

### GET /api/version
Returns Node.js runtime information.

**Response:** `200 OK`
```json
{ "node": "v20.15.0", "v8": "11.3.244.8", "uv": "1.46.0", "openssl": "3.0.13", "platform": "linux", "arch": "x64" }
```

---

## Users

### GET /api/users
List all users.

**Response:** `200 OK`
```json
{ "success": true, "data": [...], "count": 3 }
```

### GET /api/users/:id
Get user by ID.

**Response:** `200 OK` or `404 Not Found`

### POST /api/users
Create a new user.

**Request Body:** `{ "name": "string", "email": "string", "role"?: "string" }`  
**Response:** `201 Created` or `400 Bad Request`

### PUT /api/users/:id
Update a user.

**Request Body:** Any user fields to update  
**Response:** `200 OK` or `404 Not Found`

### DELETE /api/users/:id
Delete a user.

**Response:** `200 OK` or `404 Not Found`

---

## Crypto (Node 24: BROKEN)

### POST /api/crypto/encrypt
Encrypt text using AES-192-CBC.

**Request Body:** `{ "text": "string" }`  
**Response:** `200 OK` or `400 Bad Request` or `500 Internal Server Error` (Node 24)

**Node 24 Error:** `TypeError: crypto.createCipher is not a function`

### POST /api/crypto/decrypt
Decrypt hex-encoded ciphertext.

**Request Body:** `{ "encrypted": "string" }`  
**Response:** `200 OK` or `400 Bad Request` or `500 Internal Server Error` (Node 24)

---

## Utils (Node 24: BROKEN)

### GET /api/utils/type-check
Run util.is*() type checks against sample values.

**Response:** `200 OK` or `500 Internal Server Error` (Node 24)

**Node 24 Error:** `TypeError: util.isString is not a function`

---

## Legacy APIs

### GET /api/legacy/punycode
Test built-in punycode module.

**Response:** `200 OK` or `500 Internal Server Error`

### GET /api/legacy/url-parse
Parse a URL using url.parse().

**Query Params:** `?url=<encoded-url>` (optional, has default)  
**Response:** `200 OK` or `500 Internal Server Error`

### POST /api/legacy/buffer-constructor
Create a Buffer using deprecated constructor.

**Request Body:** `{ "text"?: "string" }` (optional, has default)  
**Response:** `200 OK` or `500 Internal Server Error`

---

## OpenSSL

### GET /api/openssl/info
Get OpenSSL version and security level information.

**Response:** `200 OK`

### GET /api/openssl/weak-key
Generate an RSA key pair.

**Query Params:** `?bits=<number>` (default: 1024)  
**Response:** `200 OK` or `500 Internal Server Error`

### POST /api/openssl/sign
Sign a message with a 1024-bit RSA key.

**Request Body:** `{ "message"?: "string" }` (optional, has default)  
**Response:** `200 OK` or `500 Internal Server Error`

---

## Error Response Format
All errors return:
```json
{ "success": false, "error": "message", "note"?: "upgrade guidance" }
```

## Related Documentation

- [Data Models](data-models.md)
- [Interfaces](interfaces.md)
- [Workflows](../behavior/workflows.md)
