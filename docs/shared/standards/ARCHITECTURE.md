# Architecture

Trace an action from user input to persistence and back. Record module boundaries, source paths, data ownership and failure handling in the app architecture. Check existing utilities before adding abstractions.

For infrastructure, expose domain operations through provider-independent interfaces. Keep provider credentials, SDK types and error translation inside adapters. Verify equivalent behavior against the same contract tests.

Use [ADR-0001](../decisions/ADR-0001-Document-Architecture.md) for document capabilities. Record applicability and evidence for each affected boundary.

