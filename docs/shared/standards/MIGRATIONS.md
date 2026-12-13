# Migrations

1. Inventory source versions and invariants. Define batch boundaries, checkpoints, stop conditions and rollback steps.
2. Rehearse on isolated fixtures. Restore an independent backup and compare reconstructed records with the baseline.
3. Obtain explicit approval before production migration. Migrate one increment at a time, checking counts, identities, content and relationships before advancing.
4. On mismatch halt, retain the source and diagnose from the last verified checkpoint. Obtain approval before destructive rollback.
5. Document recovery evidence. Keep legacy data until recovery is verified and the owner explicitly approves deletion of the specified data separately.

