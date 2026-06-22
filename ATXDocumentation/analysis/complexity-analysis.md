# Complexity Analysis

## Cyclomatic Complexity Assessment

### Low Complexity (1-3 paths)
- `server/index.js` — Linear bootstrap, one branch (SIGTERM handler)
- `server/app.js` — Linear middleware configuration, no branches
- `server/middleware/errorHandler.js` — 3 paths (status fallback, message fallback, dev mode check)
- `server/controllers/utilsController.js` — 2 paths (success/catch)
- `server/routes/api.js` — Linear route mapping

### Medium Complexity (4-8 paths)
- `server/controllers/usersController.js` — 5 exported functions, each with 2-3 paths (validation + not-found)
- `server/controllers/cryptoController.js` — 4 paths per function (missing input, success, catch)
- `server/controllers/opensslController.js` — 5-6 paths (param parsing, version checks, try/catch)
- `server/controllers/legacyController.js` — 3 functions × 2-3 paths each

### Higher Complexity (Frontend)
- `public/app.js` — ~15 paths across 6 view functions with DOM manipulation, async API calls, and conditional rendering based on Node version

## Hotspots

### 1. `public/app.js` (Frontend SPA)
- Highest complexity in the codebase
- Multiple nested async operations
- DOM manipulation with string interpolation (potential XSS if inputs weren't controlled)
- 6 view functions with event handler registration

### 2. `server/controllers/legacyController.js`
- Three independent feature demonstrations in one file
- Each with try/catch error handling
- Highest comment-to-code ratio (documentation-heavy)

### 3. `tests/upgrade/node-compatibility.test.js`
- Version-dependent test logic
- Conditional assertions based on `NODE_MAJOR`

## Maintainability Index

| Component | Rating | Rationale |
|-----------|--------|-----------|
| Server controllers | High | Small, focused functions with clear single responsibility |
| Express setup | High | Standard boilerplate, well-organized |
| Error handling | High | Simple, consistent pattern |
| Frontend SPA | Medium | Large single file, no component abstraction |
| Test suite | High | Well-organized by type (unit/integration/upgrade) |

## Coupling Assessment

- **Low coupling** between controllers (no controller-to-controller dependencies)
- **Router is the coupling point** — all controllers connect through routes/api.js
- **Frontend coupled to API shape** — fetches JSON from specific endpoint paths
- **Tests coupled to server/app.js** — all tests import the Express app directly

## Related Documentation

- [Code Metrics](code-metrics.md)
- [Dependency Analysis](dependency-analysis.md)
- [Maintenance Burden](../technical-debt/maintenance-burden.md)
