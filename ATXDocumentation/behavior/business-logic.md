> ⚠️ **Early Access**: Behavior documentation is in early access. Please review critically.

# Business Logic

## Users Domain — `server/controllers/usersController.js`

### Data Store
- In-memory array seeded with 3 users (Alice/admin, Bob/user, Carol/user)
- Each user has: `id` (string), `name` (string), `email` (string), `role` (string, default "user")

### Business Rules
1. **Create User**: Requires `name` and `email` fields. Returns 400 if either missing. Assigns UUID v4 as `id`. Default role is "user".
2. **Get User by ID**: Returns 404 with error message if user not found by `id` match.
3. **Update User**: Merges request body into existing user. Preserves original `id` (cannot be overwritten via body). Returns 404 if not found.
4. **Delete User**: Removes user from array by splice. Returns the removed user object. Returns 404 if not found.
5. **List All Users**: Returns all users with count. No pagination, filtering, or sorting.

## Crypto Domain — `server/controllers/cryptoController.js`

### Business Rules
1. **Encrypt**: Requires `text` in request body. Returns 400 if missing. Encrypts using AES-192-CBC with app secret as password. Returns hex-encoded ciphertext.
2. **Decrypt**: Requires `encrypted` in request body. Returns 400 if missing. Decrypts hex-encoded ciphertext back to UTF-8 plaintext.
3. **Error Recovery**: Both operations catch errors and return 500 with descriptive message and upgrade guidance note.

## Utils Domain — `server/controllers/utilsController.js`

### Business Rules
1. **Type Check**: Runs `util.isArray`, `isString`, `isNumber`, `isNull`, `isObject`, `isBoolean`, `isDate` against 7 sample values (array, string, number, null, object, boolean, date).
2. Returns results as array of objects with label and boolean results for each type check.
3. Includes `nodeVersion` in response for diagnostics.

## Legacy Domain — `server/controllers/legacyController.js`

### Business Rules
1. **Punycode Check**: Converts 4 internationalized domain examples using `punycode.toASCII()` and `punycode.toUnicode()`.
2. **URL Parse**: Parses a URL (from query param or default) using `url.parse()`. Extracts protocol, host, hostname, port, pathname, query, hash, auth.
3. **Buffer Constructor**: Creates a Buffer from text (from body or default). Returns hex, base64, and length representations.

## OpenSSL Domain — `server/controllers/opensslController.js`

### Business Rules
1. **OpenSSL Info**: Returns Node version, OpenSSL version, security level note (differs by Node version), and minimum RSA bits.
2. **Generate Weak Key**: Generates RSA key pair with configurable modulus (default 1024 bits from query param). Includes warning for sub-2048 keys on Node 24+.
3. **Sign With Weak Key**: Generates 1024-bit RSA pair, signs a message with SHA-256, verifies the signature. Returns signature hex snippet and verification result.

## Related Documentation

- [Workflows](workflows.md)
- [Decision Logic](decision-logic.md)
- [API Reference](../reference/api-reference.md)
