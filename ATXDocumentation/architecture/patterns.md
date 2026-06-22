# Architectural Patterns

## Patterns Used

### 1. MVC-like Layered Architecture
The server follows a simplified Model-View-Controller pattern:
- **Controllers** (`server/controllers/`) — Handle business logic and data manipulation
- **Routes** (`server/routes/api.js`) — Map URLs to controller actions (Router layer)
- **Middleware** (`server/middleware/`) — Cross-cutting concerns
- **No explicit Model layer** — In-memory data store managed directly in controllers

### 2. Middleware Pipeline (Chain of Responsibility)
Express middleware stack processes requests sequentially:
```
Request → helmet → cors → morgan → json parser → urlencoded parser → router → error handler → Response
```

### 3. Single-Page Application (SPA) Pattern
- Server serves static assets and provides API endpoints
- Client handles view routing and UI rendering entirely in JavaScript
- SPA fallback: all non-API routes return `index.html`

### 4. RESTful Resource Design
User endpoints follow REST conventions:
- `GET /api/users` — List all
- `GET /api/users/:id` — Get one
- `POST /api/users` — Create
- `PUT /api/users/:id` — Update
- `DELETE /api/users/:id` — Remove

### 5. Graceful Shutdown Pattern
Server listens for SIGTERM and closes the HTTP server before exiting, allowing in-flight requests to complete.

### 6. Environment-Based Configuration
Uses `.env` file loaded via `dotenv` for PORT, NODE_ENV, and APP_SECRET. Defaults provided for all values.

## Anti-Patterns Identified

### 1. Password-Based Encryption Without IV
`cryptoController.js` uses `crypto.createCipher()` which internally derives key and IV from a password — this is cryptographically weak and was removed for security reasons.

### 2. In-Memory State Without Persistence
User data stored in a plain array. Data is lost on restart. No persistence layer abstraction exists.

### 3. Shared Mutable State
The users array is module-level state directly mutated by controller functions. No data access layer or repository pattern isolates this.

### 4. Use of Deprecated APIs
Multiple controllers deliberately use deprecated Node.js APIs as the core purpose of this testbed.

## Related Documentation

- [System Overview](system-overview.md)
- [Components](components.md)
- [Technical Debt Report](../technical-debt-report.md)
