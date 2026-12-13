# Sync knowledge

Use a reviewed Git snapshot. No background service or live lookup is needed. Both agents read the same committed Markdown.

## First adoption

1. Select a reviewed central commit. Copy the three agents files under `docs/shared/agents/`. Select only relevant standards and accepted decisions. Preserve central relative paths under `docs/shared/`.
2. For routing tables and other links, keep locally available links relative. Render omitted references as plain central paths in the local copy and record this adaptation. Include any document needed to execute an adopted rule offline.
3. Create `docs/shared/MANIFEST.md` with the source repository, review date and one row per copied file. The full source Git SHA is the version. Use the following columns.

| Central path | Source SHA | Applies to | Local adaptation or override | Approval reference |
| --- | --- | --- | --- | --- |
| [path] | [full SHA] | [scope] | [none or local decision ID and section] | [evidence or pending] |

4. Keep app knowledge outside the snapshot. Record exceptions in `docs/DECISIONS.md` with scope, rationale and approval. Pending exceptions cannot displace approved decisions. Point both agent files at the local protocol and manifest.

## Refresh when shared guidance changes

Compare each pinned central file with its candidate version and the local copy. Review upstream and local differences side by side. Preserve local changes and resolve conflicts explicitly. Leave conflicted files pinned and record the outstanding issue. Never replace app docs or reapply templates wholesale.

Update only reviewed rows and files together. Validate local links and both agent entry points with network access unavailable. Commit the diff and manifest together. When offline, continue with the pinned version and flag pending refreshes.

