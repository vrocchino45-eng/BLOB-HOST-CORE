# DEV-02A/B — Coordination Checkpoint

**Baseline:** `7f03d4c879c3932cbfd424a7452869eea2ef3dd3`
**Candidate:** `docs/dev-02a-b-candidate` at `b204f5e8b1fcade083eaa2c54efffcfb8a8a4ecd` (published; pending Director review)
**Status:** DEV-02A/B are published for review. The detailed report, dependency register, storage/read/build measurements, archive restoration evidence, archive index, and changed-files manifest were freshly retrieved from GitHub. Communication records are on this separate branch; do not merge it into production.

The shared verification pilot passed schema validation, 10/10 focused preflight tests on Python 3.11 and 3.14, two identical 541-file builds, and seven matched retrieval rounds. The shared procedure used one subprocess versus 12 and reduced measured median retrieval time by 92.91% for identical pinned content.

The exact checkpoint tree contains 9,639 blobs / 701,030,087 bytes / 7,072 unique Git blobs. The original, candidate, and coordination worktrees were measured separately. One 82-file historical bot-results family (36,067,110 bytes) was compressed to 7,508,160 bytes and restored with all paths and hashes verified. Original evidence and protected refs were preserved; no cleanup or gameplay changes occurred.

No deletion is approved. Git object storage will not shrink while refs/history are preserved. Exact hosted Node 22/Python 3.12 execution, runtime resource headroom, full historical dependency closure, and durable shared archive storage remain unresolved.

During setup, the original checkout was briefly switched and restored. Its reflog records the transition; no tracked files or pre-existing refs changed, and the checkout is clean. The detailed candidate report discloses this deviation.

Canonical detailed result is on the isolated candidate branch at `docs/planning/dev-02/DIRECTOR-REPORT.md`, with the dependency register at `docs/planning/dev-02/DEPENDENCY-REGISTER.md`. The archive sample remains in local session storage and is not published here.
