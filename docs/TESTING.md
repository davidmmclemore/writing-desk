# The Writing Desk testing

## Isolated regression

- **Behavior and test path** — Plan writing across apps while drafts stay at source. Test entry from package.json.
- **Setup and synthetic fixtures** — Use npm ci with synthetic records and isolated services.
- **Exact command or manual steps** — `npm test` (node --test tests/*.test.mjs). Then use npm run dev. Discover an RSS entry and check the link leads to the original publication.
- **Expected result** — Command exits successfully. Check the described behavior independently.
- **Actual result, environment and SHA** — Static script check only at b1bafc61e8ac50249c9bcd6f25bcb9ae4580bbaa. Runtime unknown.
- **Skipped checks and reason** — No application execution during documentation rollout.

