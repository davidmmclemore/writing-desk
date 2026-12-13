# Shared protocol for Codex and Claude Code

## Before editing

- Treat GitHub as authoritative for application knowledge. Use the committed snapshot offline and flag any uncertainty about freshness.
- Keep repository instructions concise. Follow [task routing](CONTEXT_OPTIMIZATION.md) and avoid repeating broad exploration.
- Before substantial work check `git status --short --branch`, recent relevant commits with `git log -5 -- <paths>`, current state and the latest handoff. Flag missing records.
- Identify active work and coordinate disjoint files with other agents. Pause overlapping edits until ownership is clear.

## During work

- Preserve approved decisions. Never invent requirements or implementation status. Separate verified behavior with evidence, assumptions to check, and proposals awaiting approval.
- Trace the affected path and reuse existing components, utilities, patterns and infrastructure. Keep refactoring limited to the task.
- Protect credentials, secrets and private data in code, logs, examples and handoffs.
- Obtain explicit approval for each destructive operation, production migration, legacy deletion or production deployment. Verify recovery before legacy cleanup.

## Before reporting completion

- Run targeted tests and inspect the diff. Report failures, blockers, risks, uncertainties and unverified behavior including skipped checks and reasons.
- Update affected knowledge after meaningful changes. Leave a [handoff](HANDOFF_PROTOCOL.md) after substantial work.
- Link to evidence and record only changes. Avoid redundant summaries and unnecessary context.

