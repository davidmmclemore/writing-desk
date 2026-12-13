# Context routing

Load the smallest relevant sections. Tiers describe purpose, not a required reading sequence. Never preload the whole collection.

1. **Essential** — active agent instructions, shared protocol and app `docs/CURRENT_STATE.md`. Include latest handoff and Git checks for substantial work. Here, use README and recent history for state.
2. **Requirements** — relevant PRODUCT and FEATURES entries.
3. **Contracts** — affected architecture, schema, security, integration, design and test sections plus applicable shared standards.
4. **Direction** — philosophy, roadmap and decision history when scope or tradeoffs require them. Always resolve directly applicable accepted decisions before changing behavior.

## Routes after Tier 1

App names below refer to Markdown files under `docs/`. Use local snapshots for shared guidance offline.

| Task | App sections | Shared references |
| --- | --- | --- |
| Initialize | README, existing docs | Initialize (workflows/INITIALIZE_APP.md) |
| Feature | PRODUCT, FEATURES, TESTING, affected contracts | Implement (workflows/IMPLEMENT_FEATURE.md) |
| Mobile UI | FEATURES, DESIGN_SYSTEM, TESTING | [Design](../standards/DESIGN_SYSTEM.md) |
| Regression | FEATURES, TESTING, relevant CHANGELOG entry | Fix (workflows/FIX_BUG.md) |
| Document sync | DATA_MODEL, ARCHITECTURE, DECISIONS | [ADR](../decisions/ADR-0001-Document-Architecture.md), [storage](../standards/STORAGE.md) |
| Schema migration | DATA_MODEL, TESTING, DECISIONS | [Migrations](../standards/MIGRATIONS.md) |
| API or access change | INTEGRATIONS, DATA_MODEL | [Contracts](../standards/INTEGRATIONS.md), [security](../standards/SECURITY.md) |
| Review | Diff-related contracts, TESTING | Review (workflows/REVIEW_CODE.md) |
| Planning | PRODUCT, ROADMAP, DECISIONS | Philosophy (ecosystem/PHILOSOPHY.md), roadmap (ecosystem/MASTER_ROADMAP.md) |
| Transfer or refresh | HANDOFF or snapshot manifest | [Transfer](../workflows/HANDOFF.md) or [sync](../workflows/SYNC_KNOWLEDGE.md) |

Follow direct references only when a question remains. Reuse verified paths from the handoff and check intervening diffs before widening the search.

