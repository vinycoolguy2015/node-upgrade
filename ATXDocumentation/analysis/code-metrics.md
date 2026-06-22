# Code Metrics

## Overview

| Metric | Value |
|--------|-------|
| Total source lines (JS/HTML/CSS) | ~1,955 |
| Server-side JS | ~450 lines |
| Frontend JS | ~250 lines |
| Frontend HTML/CSS | ~100 lines |
| Test code | ~700 lines |
| Source files | 12 (9 server + 3 frontend) |
| Test files | 9 |
| Config/doc files | 7 |

## File Size Distribution

| File | Lines (approx) | Complexity |
|------|----------------|------------|
| public/app.js | 250 | Medium (multiple views, DOM manipulation) |
| tests/upgrade/node-compatibility.test.js | 150 | Low (assertions only) |
| server/controllers/legacyController.js | 100 | Low (3 independent handlers) |
| server/controllers/opensslController.js | 95 | Low (straightforward crypto calls) |
| server/controllers/cryptoController.js | 55 | Low (2 simple handlers) |
| server/controllers/utilsController.js | 50 | Low (single handler) |
| server/controllers/usersController.js | 45 | Low (CRUD operations) |
| server/routes/api.js | 45 | Low (route definitions) |
| server/app.js | 40 | Low (middleware setup) |
| server/index.js | 20 | Low (bootstrap only) |
| server/middleware/errorHandler.js | 15 | Low (single function) |

## Code-to-Test Ratio

- **Source code**: ~700 lines (server + frontend JS)
- **Test code**: ~700 lines
- **Ratio**: ~1:1 (good coverage density)

## Dependencies

- **Production deps**: 6
- **Dev deps**: 3
- **Total**: 9 (lean dependency footprint)

## Related Documentation

- [Complexity Analysis](complexity-analysis.md)
- [Program Structure](../reference/program-structure.md)
