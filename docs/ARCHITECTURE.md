# The Writing Desk architecture

## Implementation map

- **Entry points and module boundaries** — app/layout.tsx in Next.js (package.json).
- **Request or event flow** — Next.js composes route children through the root layout. Trace page actions separately from the shell.
- **Data ownership and failure paths** — Isolated writingdesk tables and RSS discovery via app/api/discover/route.ts. Failure handling unverified.
- **Provider interfaces and adapters** — Imports at the reviewed boundary — `import type {Metadata,Viewport} from 'next'; import './globals.css';`
- **Applicable decisions and deviations** — [ADR-0001](shared/decisions/ADR-0001-Document-Architecture.md) governs user documents only. Implementation parity is unverified.

