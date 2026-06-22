# Components

## Server Components

### 1. Entry Point — `server/index.js`
**Responsibility:** Application bootstrap and lifecycle management
- Loads environment variables via dotenv
- Creates and starts the HTTP server
- Logs startup information (port, Node version, environment)
- Handles graceful shutdown on SIGTERM

### 2. Application Setup — `server/app.js`
**Responsibility:** Express application configuration and middleware orchestration
- Configures security middleware (Helmet with CSP disabled)
- Enables CORS for cross-origin requests
- Sets up HTTP request logging (Morgan, combined format)
- Parses JSON and URL-encoded request bodies
- Mounts static file server for SPA assets
- Mounts API router at `/api`
- Provides health check endpoint at `/health`
- Implements SPA fallback (wildcard route serves `index.html`)
- Attaches global error handler

### 3. API Router — `server/routes/api.js`
**Responsibility:** Route definition and controller mapping
- Maps HTTP methods and paths to controller functions
- Groups endpoints by domain (users, crypto, utils, legacy, openssl)
- Provides inline `/version` endpoint for Node.js runtime info

### 4. Users Controller — `server/controllers/usersController.js`
**Responsibility:** CRUD operations for user resources
- Manages in-memory user data store (array)
- Generates UUIDs for new user records
- Validates required fields (name, email)
- Supports getAll, getById, create, update, remove operations

### 5. Crypto Controller — `server/controllers/cryptoController.js`
**Responsibility:** Symmetric encryption/decryption demonstration
- Uses `crypto.createCipher`/`createDecipher` (removed in Node 24)
- AES-192-CBC algorithm with password-based key derivation
- Provides encrypt and decrypt endpoints
- Returns helpful error messages when APIs are unavailable

### 6. Utils Controller — `server/controllers/utilsController.js`
**Responsibility:** Demonstrates deprecated `util.is*()` type-checking methods
- Calls `util.isString`, `isNumber`, `isNull`, `isObject`, `isBoolean`, `isDate` (removed in Node 24)
- Tests against multiple sample values
- Returns structured type-check results

### 7. Legacy Controller — `server/controllers/legacyController.js`
**Responsibility:** Demonstrates three additional deprecated patterns
- `punycodeCheck`: Uses built-in `punycode` module for IDN encoding
- `urlParseCheck`: Uses `url.parse()` for URL decomposition
- `bufferConstructorCheck`: Uses `new Buffer()` constructor

### 8. OpenSSL Controller — `server/controllers/opensslController.js`
**Responsibility:** RSA key generation and OpenSSL version information
- Generates RSA key pairs with configurable modulus length
- Signs messages with generated keys
- Reports OpenSSL version and security level details
- Warns about Node 24 OpenSSL 3.5 restrictions

### 9. Error Handler Middleware — `server/middleware/errorHandler.js`
**Responsibility:** Global error handling
- Catches unhandled errors from route handlers
- Returns structured JSON error responses
- Includes stack traces in development mode
- Logs errors to console with method, path, status, and message

## Frontend Components

### 10. SPA Shell — `public/index.html`
**Responsibility:** HTML structure and navigation
- Provides nav buttons for view switching
- Contains view container for dynamic content rendering
- Links CSS and client-side JavaScript

### 11. SPA Client — `public/app.js`
**Responsibility:** Client-side application logic
- Implements view-based routing via button click handlers
- Provides `api()` helper for fetch-based HTTP requests
- Renders six views: dashboard, users, crypto, utils, legacy, openssl
- Displays Node.js version badge with color-coded status
- Handles user CRUD operations via UI forms

### 12. Styles — `public/styles.css`
**Responsibility:** Visual presentation

## Related Documentation

- [System Overview](system-overview.md)
- [Dependencies](dependencies.md)
- [Interfaces](../reference/interfaces.md)
