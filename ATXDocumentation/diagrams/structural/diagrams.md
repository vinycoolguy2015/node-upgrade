# Structural Diagrams

## Component Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        node-upgrade-testbed                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────┐     ┌──────────────────────────────────────┐  │
│  │   Frontend   │     │            Server (Express)           │  │
│  │  (public/)   │────▶│                                      │  │
│  │             │     │  ┌────────────────────────────────┐  │  │
│  │ index.html  │     │  │  Middleware Pipeline            │  │  │
│  │ app.js      │     │  │  helmet→cors→morgan→bodyParser │  │  │
│  │ styles.css  │     │  └────────────────────────────────┘  │  │
│  └─────────────┘     │                                      │  │
│                       │  ┌────────────────────────────────┐  │  │
│                       │  │  Router (routes/api.js)         │  │  │
│                       │  └──────────┬─────────────────────┘  │  │
│                       │             │                         │  │
│                       │  ┌──────────▼─────────────────────┐  │  │
│                       │  │  Controllers                    │  │  │
│                       │  │  ┌─────────────────────────┐   │  │  │
│                       │  │  │ usersController    [OK]  │   │  │  │
│                       │  │  │ cryptoController   [❌]  │   │  │  │
│                       │  │  │ utilsController    [❌]  │   │  │  │
│                       │  │  │ legacyController   [⚠️]  │   │  │  │
│                       │  │  │ opensslController  [OK]  │   │  │  │
│                       │  │  └─────────────────────────┘   │  │  │
│                       │  └────────────────────────────────┘  │  │
│                       │                                      │  │
│                       │  ┌────────────────────────────────┐  │  │
│                       │  │  Error Handler (middleware/)    │  │  │
│                       │  └────────────────────────────────┘  │  │
│                       └──────────────────────────────────────┘  │
│                                                                   │
│  Legend: [OK] Node 24 compatible  [❌] Breaks  [⚠️] Deprecated   │
└─────────────────────────────────────────────────────────────────┘
```

## Module Dependency Graph

```
                    server/index.js
                         │
                    server/app.js
                    ╱    │    ╲
                  ╱      │      ╲
           npm pkgs   routes/   middleware/
        (express,     api.js    errorHandler.js
         cors,          │
         helmet,        │
         morgan)        │
                   ┌────┼────────────┬──────────────┐
                   │    │            │              │
            users    crypto      utils         legacy      openssl
         Controller Controller Controller   Controller  Controller
              │        │           │            │  │         │
            uuid    crypto      util         url punycode  crypto
           (npm)   (built-in) (built-in)  (built-in)(dep) (built-in)
```

## Package Dependency Structure

```
package.json
├── dependencies (6)
│   ├── express@4.18.2 ─── Primary framework
│   ├── cors@2.8.5 ─────── CORS middleware
│   ├── helmet@7.1.0 ───── Security headers
│   ├── morgan@1.10.0 ──── Request logging
│   ├── uuid@9.0.1 ─────── ID generation
│   └── dotenv@16.4.5 ──── Env config
└── devDependencies (3)
    ├── jest@29.7.0 ─────── Test runner
    ├── supertest@6.3.4 ─── HTTP assertions
    └── nodemon@3.1.4 ───── Dev server
```

## Related Documentation

- [Components](../../architecture/components.md)
- [Dependencies](../../architecture/dependencies.md)
