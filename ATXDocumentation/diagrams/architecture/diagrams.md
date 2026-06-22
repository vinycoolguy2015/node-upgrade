# Architecture Diagrams

## System Context Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                         System Boundary                            │
│                                                                    │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │              node-upgrade-testbed (Port 3000)               │  │
│  │                                                             │  │
│  │  ┌─────────────────┐          ┌──────────────────────┐    │  │
│  │  │   Static Files   │          │     REST API          │    │  │
│  │  │   (public/)      │          │     (server/)         │    │  │
│  │  │                  │          │                       │    │  │
│  │  │  HTML/JS/CSS     │          │  /api/users           │    │  │
│  │  │  served by       │          │  /api/crypto          │    │  │
│  │  │  Express.static  │          │  /api/utils           │    │  │
│  │  │                  │          │  /api/legacy          │    │  │
│  │  │                  │          │  /api/openssl         │    │  │
│  │  └─────────────────┘          │  /api/version         │    │  │
│  │                                │  /health              │    │  │
│  │                                └──────────────────────┘    │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                    │
└──────────────────────────────────────────────────────────────────┘
         ▲                                           ▲
         │ HTTP (fetch)                              │ HTTP (API calls)
         │                                           │
┌────────┴─────────┐                     ┌──────────┴──────────┐
│  Web Browser      │                     │  API Consumers       │
│  (SPA Client)     │                     │  (test suite, curl)  │
└──────────────────┘                     └─────────────────────┘
```

## External Integration Points

```
┌──────────────────────────────────────┐
│         node-upgrade-testbed          │
├──────────────────────────────────────┤
│                                       │
│  External Dependencies:               │
│  ┌─────────────────────────────────┐ │
│  │ Node.js Runtime (v20)            │ │
│  │  ├── V8 JavaScript Engine        │ │
│  │  ├── OpenSSL 3.0.x              │ │
│  │  ├── libuv (async I/O)          │ │
│  │  └── Built-in modules           │ │
│  └─────────────────────────────────┘ │
│                                       │
│  npm Packages:                        │
│  ┌─────────────────────────────────┐ │
│  │ express, cors, helmet, morgan,   │ │
│  │ uuid, dotenv                     │ │
│  └─────────────────────────────────┘ │
│                                       │
│  NO external services:                │
│  × No database                        │
│  × No cache (Redis)                   │
│  × No message queue                   │
│  × No external APIs                   │
│  × No cloud services                  │
│                                       │
└──────────────────────────────────────┘
```

## Security Boundaries

```
┌─────────────────────────────────────────────────────────────┐
│                     Network Boundary                          │
│                                                              │
│   ┌──────────────────────────────────────────────────────┐  │
│   │              Application Boundary                      │  │
│   │                                                        │  │
│   │  ┌──────────────┐    ┌─────────────────────────────┐ │  │
│   │  │  Helmet       │    │  Express Application         │ │  │
│   │  │  (headers)    │───▶│                              │ │  │
│   │  └──────────────┘    │  ┌─────────────────────────┐│ │  │
│   │                       │  │ NO AUTH BOUNDARY         ││ │  │
│   │  ┌──────────────┐    │  │ All endpoints are public ││ │  │
│   │  │  CORS         │    │  │                          ││ │  │
│   │  │  (all origins)│───▶│  └─────────────────────────┘│ │  │
│   │  └──────────────┘    │                              │ │  │
│   │                       │  ┌─────────────────────────┐│ │  │
│   │                       │  │ Environment Secrets      ││ │  │
│   │                       │  │ APP_SECRET (.env only)   ││ │  │
│   │                       │  └─────────────────────────┘│ │  │
│   │                       └─────────────────────────────┘ │  │
│   └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Related Documentation

- [System Overview](../../architecture/system-overview.md)
- [Security Patterns](../../analysis/security-patterns.md)
- [Patterns](../../architecture/patterns.md)
