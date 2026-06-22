# Behavioral Diagrams

## Sequence Diagram: User CRUD (Create)

```
Client (Browser)          Express Server         usersController         uuid
      │                        │                       │                   │
      │  POST /api/users       │                       │                   │
      │  {name, email}         │                       │                   │
      │───────────────────────▶│                       │                   │
      │                        │  route match          │                   │
      │                        │──────────────────────▶│                   │
      │                        │                       │  uuidv4()         │
      │                        │                       │──────────────────▶│
      │                        │                       │◀──────────────────│
      │                        │                       │  uuid string      │
      │                        │                       │                   │
      │                        │                       │  push to array    │
      │                        │                       │                   │
      │                        │◀──────────────────────│                   │
      │  201 {success, data}   │  res.status(201).json │                   │
      │◀───────────────────────│                       │                   │
```

## Sequence Diagram: Encrypt (Node 20 vs Node 24)

```
Client              Express              cryptoController           crypto (built-in)
  │                    │                        │                        │
  │ POST /encrypt      │                        │                        │
  │ {text: "hello"}    │                        │                        │
  │───────────────────▶│                        │                        │
  │                    │───────────────────────▶│                        │
  │                    │                        │                        │
  │                    │                        │  crypto.createCipher() │
  │                    │                        │───────────────────────▶│
  │                    │                        │                        │
  │                    │                        │  [Node 20: returns     │
  │                    │                        │   cipher object]       │
  │                    │                        │◀───────────────────────│
  │                    │                        │                        │
  │                    │                        │  [Node 24: TypeError   │
  │                    │                        │   not a function]      │
  │                    │                        │◀──── THROWS ──────────│
  │                    │                        │                        │
  │                    │  Node 20: 200 {encrypted}                      │
  │◀───────────────────│  Node 24: 500 {error}  │                        │
```

## Activity Diagram: Server Startup

```
┌─────────┐
│  Start  │
└────┬────┘
     │
     ▼
┌─────────────────┐
│ dotenv.config() │ ← Load .env file
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│ require('./app')        │ ← Configure Express
│  - helmet               │
│  - cors                 │
│  - morgan               │
│  - body parsers         │
│  - static files         │
│  - API routes           │
│  - SPA fallback         │
│  - error handler        │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│ app.listen(PORT)        │
│ Log: port, version, env │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│ Register SIGTERM handler│
└────────────┬────────────┘
             │
             ▼
┌────────────────┐
│ Server Running │ ← Accepting connections
└────────────────┘
```

## State Diagram: Request Lifecycle

```
                    ┌──────────┐
                    │ RECEIVED │
                    └─────┬────┘
                          │
                    ┌─────▼────┐
                    │ MIDDLEWARE│ ← helmet, cors, morgan, parsers
                    └─────┬────┘
                          │
              ┌───────────┼───────────┐
              │           │           │
        ┌─────▼───┐ ┌────▼────┐ ┌───▼──────┐
        │ /api/*  │ │ /health │ │ static/* │
        └────┬────┘ └────┬────┘ └────┬─────┘
             │           │           │
        ┌────▼────┐      │      ┌───▼──────┐
        │CONTROLLER│     │      │ File/HTML │
        └────┬────┘      │      └────┬─────┘
             │           │           │
        ┌────▼───────────▼───────────▼────┐
        │           RESPONSE               │
        │  (200/201/400/404/500)           │
        └──────────────────────────────────┘
```

## Related Documentation

- [Workflows](../../behavior/workflows.md)
- [Decision Logic](../../behavior/decision-logic.md)
