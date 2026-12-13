# Document standard

Apply [ADR-0001](../decisions/ADR-0001-Document-Architecture.md) to user documents. App repository documentation follows initialization (workflows/INITIALIZE_APP.md).

| Scenario | Check |
| --- | --- |
| Rename or move | Change title and configured folder. Resolve the same stable ID without duplicating the document. |
| External edit | Modify Markdown and YAML outside the app, reopen, edit inside and inspect both representations for loss. |
| Editor switch | Round-trip supported formatting through rich text and Markdown using the shared engine. Flag unsupported constructs. |
| Export | Reconstruct content, IDs, metadata, relationships and revision history in a clean environment. |
| Search | Change app and workspace settings and check inclusion and exclusion, including stale results. |

Record the actual YAML fields, filename grammar, indexing precedence and compatibility limits in the app's data model once known.

