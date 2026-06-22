# ATXDocumentation — node-upgrade-testbed

Comprehensive static analysis documentation for the `node-upgrade-testbed` project.

## Project At-a-Glance

| Attribute | Value |
|-----------|-------|
| **Name** | node-upgrade-testbed |
| **Version** | 1.0.0 |
| **Language** | JavaScript (Node.js) |
| **Runtime** | Node.js 20 (locked via engines) |
| **Framework** | Express 4.18.2 |
| **Frontend** | Vanilla JS SPA (no build step) |
| **Testing** | Jest 29.7.0 + Supertest 6.3.4 |
| **LOC** | ~1,955 lines |
| **Source Files** | 20 (9 server, 3 frontend, 9 test) |

## Navigation

### Critical — Start Here
- [Technical Debt Report](technical-debt-report.md) — Priority issues and AWS transformation recommendation
- [Project Overview](project-overview.md) — Full project context and purpose

### Architecture
- [System Overview](architecture/system-overview.md) — High-level system architecture
- [Components](architecture/components.md) — Major system components
- [Dependencies](architecture/dependencies.md) — Internal and external dependencies
- [Patterns](architecture/patterns.md) — Design and architectural patterns

### Behavior
- [Business Logic](behavior/business-logic.md) — Core business rules
- [Workflows](behavior/workflows.md) — Application process flows
- [Decision Logic](behavior/decision-logic.md) — Decision trees and branching
- [Error Handling](behavior/error-handling.md) — Exception patterns

### Reference
- [Program Structure](reference/program-structure.md) — File and module hierarchy
- [Interfaces](reference/interfaces.md) — Module exports and contracts
- [Data Models](reference/data-models.md) — Type definitions
- [API Reference](reference/api-reference.md) — All endpoints documented
- [Modules](reference/modules.md) — Module organization

### Analysis
- [Code Metrics](analysis/code-metrics.md) — Quality indicators
- [Complexity Analysis](analysis/complexity-analysis.md) — Hotspots
- [Dependency Analysis](analysis/dependency-analysis.md) — Dependency mapping
- [Security Patterns](analysis/security-patterns.md) — Security implementations
- [Tech Debt](analysis/tech-debt.md) — Comprehensive assessment

### Diagrams
- [Structural](diagrams/structural/) — Component and dependency diagrams
- [Behavioral](diagrams/behavioral/) — Sequence and activity diagrams
- [Architecture](diagrams/architecture/) — System context and integration

### Technical Debt
- [Summary](technical-debt/summary.md) — Overview of findings
- [Outdated Components](technical-debt/outdated-components.md) — EOL and deprecated items
- [Maintenance Burden](technical-debt/maintenance-burden.md) — Maintenance hotspots
- [Remediation Plan](technical-debt/remediation-plan.md) — Prioritized action items

### Migration
- [Component Order](migration/component-order.md) — Migration sequence
- [Test Specifications](migration/test-specifications.md) — Validation tests
- [Validation Criteria](migration/validation-criteria.md) — Success criteria
