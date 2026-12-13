# ADR-0001 · Document architecture

**Accepted** by the owner in the central knowledge base initialization instructions.

## Context and scope

Users need to own, edit and recover documents across tools and storage providers. Apply these decisions to relevant document-oriented applications. Evaluate mixed applications by capability and leave unrelated features outside this scope.

## Decisions

1. Use Markdown for document content and YAML for metadata.
2. Select a default storage provider and allow per-app overrides.
3. Support two-way external editing. Import external changes and expose app edits externally.
4. Embed a stable ID in each readable, title-based filename.
5. Let users configure folder organization.
6. Keep metadata portable and provide exports sufficient for full reconstruction.
7. Preserve portable revision history.
8. Support offline editing with recoverable local drafts and synchronization.
9. Maintain independent backups and verify restoration.
10. Make search indexing configurable by app and workspace.
11. Share one editing engine across rich-text and Markdown modes.
12. Migrate incrementally and verify each increment.
13. Delete legacy data only after verified recovery and explicit cleanup approval.
14. Access infrastructure through provider-independent interfaces.

## Consequences

Identity must survive renames and moves. Verify round trips across editors, providers and recovery paths. See [document checks](../standards/DOCUMENT_STANDARD.md), [storage](../standards/STORAGE.md) and [migration controls](../standards/MIGRATIONS.md).

Specific schemas, providers, engine selection and conflict resolution remain unspecified. Acceptance records direction only. Implementation must be verified per app.

