# Wave 15 original failures and retries

The Wave 14 journey reached both Scar and Hub before its report accessed an unmounted Silt custody object. The retry added the guarded custody read and mount witness. Preflight compared the complete scripts and verified that single replacement. Both attempts and unchanged production source remain available. [Original and retry](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/d23a42d95e132fb9b86380501524f2e7aac3405e/EVIDENCE/director/wave-14/v1)

CI08's Windows C01 startup failure recorded zero assertions. The retry used the same Playwright and Chromium pins, timeout and assertions. PF10 and PF11 retained the failure as a readiness observation. [CI08 records](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/tree/b452d7fd3858e53cb93bb20c7bf5de80ff51fcfc/EVIDENCE/director/wave-13/v1)

The first PF11 driver exited before any browser attempt with ERR_INVALID_ARG_TYPE in its evidence path. A single path binding correction restored the diagnostic runner. No pins, assertions or timeouts changed. [PF11 phases](PF11-report.md)

The longstanding LS1E1 and LS1E2 signatures stay under baseline exception control. CI10 recorded the exact outcomes in the cross-platform report. [Verification](CI10-verified.json)

The first local CI10 archive comparison expected equal provenance tags across CI09 and CI10. The verifier now checks both expected commit IDs separately and compares every mounted outcome field exactly. No test case, artifact, or tolerance changed.
