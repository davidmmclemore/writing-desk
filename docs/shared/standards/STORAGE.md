# Storage

For document apps, test the default provider, a per-app override and removal of the override. Verify that switching providers leaves existing data locatable. Record any required migration separately.

Exercise offline edits across restart, interrupted sync and an external edit to the same document. Verify draft recovery, surface conflicts and check retries for duplicates or lost revisions.

Keep independent backups outside the primary failure domain. Restore a synthetic snapshot into isolated storage and compare content hashes, metadata, IDs and history. Record backup reference, date, mismatches and recovery result. A successful sync alone cannot prove recovery.

