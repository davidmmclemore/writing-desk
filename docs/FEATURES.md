# The Writing Desk features

## Workflow baseline

- **Feature and status** — Plan writing across apps while drafts stay at source — documented in README.md, runtime unverified.
- **User action and expected result** — Discover an RSS entry and check the link leads to the original publication.
- **Acceptance cases and edge cases** — Proposed regression check above. Also exercise empty input and denied access where applicable.
- **Observed behavior and code path** — app/layout.tsx — Next.js composes route children through the root layout. Trace page actions separately from the shell.
- **Test evidence and gaps** — See [testing](TESTING.md). Runtime result unknown.


See [implementation evidence](DATA_MODEL.md) for the reviewed boundary.
