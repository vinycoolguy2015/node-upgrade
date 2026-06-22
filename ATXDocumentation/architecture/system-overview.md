# System Overview

## Architecture Style

The application follows a **monolithic MVC-like architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                    Client (Browser)                       │
│              Vanilla JS SPA (public/app.js)              │
└───────────────────────┬─────────────────────────────────┘
                        │ HTTP (fetch → /api/*)
┌───────────────────────▼─────────────────────────────────┐
│                  Express Server                           │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Middleware Stack                                   │   │
│  │  helmet → cors → morgan → json → urlencoded      │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Router (routes/api.js)                            │   │
│  │  /api/users/*   → usersController                │   │
│  │  /api/crypto/*  → cryptoController               │   │
│  │  /api/utils/*   → utilsController                │   │
│  │  /api/legacy/*  → legacyController               │   │
│  │  /api/openssl/* → opensslController              │   │
│  │  /api/version   → inline handler                 │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Static File Server (public/)                      │   │
│  │  index.html, app.js, styles.css                   │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Error Handler (middleware/errorHandler.js)        │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

## Deployment Model

- **Single-process Node.js server** listening on PORT (default: 3000)
- Serves both API and static frontend from the same process
- Graceful shutdown via SIGTERM handler
- No clustering or load balancing
- No reverse proxy configuration present

## Key Architectural Decisions

1. **Monolithic deployment** — Single Express server handles API + static assets
2. **No external data store** — In-memory array for user data (lost on restart)
3. **No authentication/authorization** — Open API endpoints
4. **SPA fallback routing** — All non-API routes serve `index.html`
5. **CommonJS modules** — Uses `require()` throughout (no ES modules)
6. **Synchronous crypto** — Uses sync crypto methods for simplicity

## Related Documentation

- [Components](components.md)
- [Dependencies](dependencies.md)
- [Patterns](patterns.md)
