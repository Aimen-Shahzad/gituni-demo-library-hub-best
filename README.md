# LibraryHub (BEST)

A clean, strictly layered Next.js 15 + TypeScript library management demo built for **GitUni** architectural analysis.

- **Domain:** Library management (Books, Members, Loans)
- **Grade:** BEST — zero layer violations, zero circular dependencies, zero dead files, 100 % resolved API calls
- **Spec:** [PROJECT_SPEC.md](./PROJECT_SPEC.md)

## Architecture

```
Page → Component → Hook ──fetch──▶ API route → Service → Repository → Database
```

Shared utilities, domain types, and constants live in `src/types`, `src/utils`, and `src/constants` and never import from upper layers.
