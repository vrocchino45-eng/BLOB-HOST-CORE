# DEV-03A — Coordination Checkpoint

**Source baseline:** `b204f5e8b1fcade083eaa2c54efffcfb8a8a4ecd`
**Candidate:** `docs/dev-03a-candidate` at `3753aa514dfbd92a2e681468789f030b1bcb5739`
**Status:** Candidate and coordination records published and freshly retrieved; pending Director review.

The sparse worktree materializes 2,839 / 9,654 tracked files (70.59% fewer) and 20,252,446 / 701,810,591 tracked bytes (97.11% fewer). Sparse and full Vite builds produced identical 541-file SHA-256 manifests. DEV-01 preflight passed 10/10. C62 remains **FAIL** for the same provenance mismatch and three undefined-method findings in both worktrees. Node 22/Python 3.12 hosted qualification, optional-test dependency closure, runtime headroom, and shared archive storage remain unresolved.

Only four DEV-03A planning/evidence documents changed. No source, gameplay, CI, root instructions, evidence, protected refs, or original checkout files were changed. No cleanup, archive migration, merge, or history rewrite was performed. No deletion is approved.

Canonical report and evidence: `docs/planning/dev-03a/DIRECTOR-REPORT.md`, `DEPENDENCY-REGISTER.md`, `MEASUREMENTS.json`, and `CHANGED-FILES.json` on the candidate branch. The prior DEV-02 archive sample remains in local session storage; it has not been migrated.

The communication branch remains separate from production. IN05 is protected; IN06 isolated-only; M01 unqualified; Wave 15 v19 gated; Wave 16 unopened. Historical HC, LS1, Connection, Bot, Wave, AR, MF, and DD identities remain preserved.
