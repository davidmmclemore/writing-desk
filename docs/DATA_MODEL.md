# The Writing Desk data model

## Persistence boundary

- **Entity and stable key** — Isolated writingdesk tables and RSS discovery via app/api/discover/route.ts. Additional key constraints unknown.
- **Fields, types and constraints** — Consult README.md and the existing implementation before changing serialization. Full field types unknown.
- **Relationships and access scope** — Isolated writingdesk tables and RSS discovery via app/api/discover/route.ts. Verify isolation using synthetic records.
- **Persistence and schema version** — See [architecture](ARCHITECTURE.md). Version unknown.
- **Migration, export and recovery checks** — No migration performed. Verify identities and relationships after isolated restore.


## Reviewed boundary

Discovery POST compares the Origin header with the request URL origin and returns HTTP 403 on mismatch before database access. Source — `app/api/discover/route.ts`.
