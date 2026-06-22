# Technical Debt Report — node-upgrade-testbed

## 🎯 AWS Transformation Recommendation

### **RECOMMENDED TRANSFORMATIONS: AWS/nodejs-version-upgrade**

This codebase is locked to Node.js 20 (`"engines": {"node": "=20"}`) and intentionally uses multiple Node.js APIs that have been removed or deprecated in Node.js 22 and 24, including `crypto.createCipher`, `util.isString`, `require('punycode')`, `url.parse()`, and `new Buffer()`. The AWS/nodejs-version-upgrade transformation would automate the upgrade to Node.js 24 by replacing all deprecated/removed API calls with their modern equivalents, updating the engine constraint, and ensuring compatibility with OpenSSL 3.5.

---

## Executive Summary

This project ("node-upgrade-testbed") carries **significant technical debt** stemming from its intentional use of deprecated and removed Node.js APIs. While designed as a testbed for upgrade validation, the patterns it demonstrates represent real-world technical debt that must be resolved before upgrading to Node.js 22 or 24.

**Critical Finding:** The application cannot run on Node.js 24 without code changes. Six breaking issues have been identified, two of which cause hard runtime failures.

---

## Priority Summary

| # | Issue | Severity | Impact |
|---|-------|----------|--------|
| 1 | Node.js runtime locked to v20 (approaching maintenance) | High | Runtime EOL risk |
| 2 | `crypto.createCipher/Decipher` removed in Node 24 | High | Hard runtime failure |
| 3 | `util.is*()` methods removed in Node 24 | High | Hard runtime failure |
| 4 | `require('punycode')` deprecated built-in | Medium | Deprecation warning, future removal |
| 5 | `url.parse()` deprecated | Medium | Deprecation warning, future removal |
| 6 | `new Buffer()` constructor deprecated | Medium | Deprecation warning, throws in strict mode |
| 7 | 1024-bit RSA keys below OpenSSL 3.5 minimum for TLS | Medium | TLS handshake rejection on Node 24 |
| 8 | Express 4.18.2 (Express 5 available) | Low | Framework modernization opportunity |

---

## Detailed Sections

- [Technical Debt Summary](technical-debt/summary.md)
- [Outdated Components](technical-debt/outdated-components.md)
- [Maintenance Burden](technical-debt/maintenance-burden.md)
- [Remediation Plan](technical-debt/remediation-plan.md)

## Related Analysis

- [Architecture Overview](architecture/system-overview.md)
- [Dependency Analysis](analysis/dependency-analysis.md)
- [Security Patterns](analysis/security-patterns.md)
- [Migration Planning](migration/component-order.md)
