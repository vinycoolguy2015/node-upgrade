> ⚠️ **Early Access**: Behavior documentation is in early access. Please review critically.

# Workflows

## 1. HTTP Request Processing Workflow

**Entry Point:** Any incoming HTTP request to the Express server

```
Client Request
  → Helmet (security headers)
  → CORS (cross-origin handling)
  → Morgan (request logging)
  → Body Parser (JSON/urlencoded)
  → Route Matching
    → /api/* → API Router → Controller → JSON Response
    → /health → Health check handler → JSON Response
    → /* (non-API) → Static file or SPA fallback (index.html)
  → Error Handler (if error thrown)
```

## 2. User CRUD Workflow

**Entry Point:** `POST /api/users`, `GET /api/users`, `GET /api/users/:id`, `PUT /api/users/:id`, `DELETE /api/users/:id`

### Create User
```
POST /api/users { name, email, role? }
  → Validate: name and email present?
    → No: 400 { error: "name and email are required" }
    → Yes: Generate UUID → Push to array → 201 { data: newUser }
```

### Read User(s)
```
GET /api/users
  → Return all users with count

GET /api/users/:id
  → Find by id in array
    → Not found: 404 { error: "User not found" }
    → Found: 200 { data: user }
```

### Update User
```
PUT /api/users/:id
  → Find index by id
    → Not found: 404
    → Found: Merge body into user (preserve id) → 200 { data: updatedUser }
```

### Delete User
```
DELETE /api/users/:id
  → Find index by id
    → Not found: 404
    → Found: Splice from array → 200 { data: removedUser }
```

## 3. Encryption/Decryption Workflow

**Entry Point:** `POST /api/crypto/encrypt`, `POST /api/crypto/decrypt`

```
POST /api/crypto/encrypt { text }
  → Validate: text present?
    → No: 400
    → Yes: createCipher(AES-192-CBC, SECRET)
      → cipher.update(text, utf8, hex)
      → cipher.final(hex)
      → 200 { data: { encrypted } }
    → On error (Node 24): 500 with upgrade note

POST /api/crypto/decrypt { encrypted }
  → Validate: encrypted present?
    → No: 400
    → Yes: createDecipher(AES-192-CBC, SECRET)
      → decipher.update(encrypted, hex, utf8)
      → decipher.final(utf8)
      → 200 { data: { decrypted } }
    → On error (Node 24): 500 with upgrade note
```

## 4. Server Lifecycle Workflow

**Entry Point:** `node server/index.js`

```
Start:
  dotenv.config() → Load .env
  require('./app') → Configure Express
  app.listen(PORT) → Start listening
  Log: port, Node version, environment

Shutdown:
  SIGTERM signal received
  → Log shutdown message
  → server.close() (stop accepting new connections)
  → Wait for in-flight requests to complete
  → process.exit(0)
```

## 5. SPA Client Routing Workflow

**Entry Point:** Page load or navigation button click

```
Page Load:
  → IIFE executes
  → Register click handlers on all .nav-btn elements
  → Render 'dashboard' view (default)
  → Fetch /api/version for Node badge

Navigation:
  → User clicks nav button
  → Remove 'active' class from all buttons
  → Add 'active' to clicked button
  → Set currentView = button's data-view
  → Call render(currentView)
  → View function renders HTML into #view-container
  → View function makes API calls and updates DOM
```

## Related Documentation

- [Business Logic](business-logic.md)
- [Decision Logic](decision-logic.md)
- [Components](../architecture/components.md)
