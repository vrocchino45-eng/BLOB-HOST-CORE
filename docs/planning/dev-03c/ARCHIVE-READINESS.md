# DEV-03C GitHub Release Archive Readiness

**Status:** Read-only verification and publication proposal only. No tag, release, upload, migration, or repository-setting change was made.

## Repository access and observed release state

Fresh anonymous GitHub REST reads confirmed `vrocchino45-eng/BLOB-HOST-CORE` is public. On 2026-12-02, the repository metadata reported size `209675 KB`; this is GitHub repository metadata, not a release-asset billing measurement.

The public Releases API returned 13 releases, 34 assets, and 38,419,742 total asset bytes. All 13 reported `immutable: false`. The repository rulesets endpoint returned an empty list. This does not independently verify classic branch protection or account/organization-level release controls. No release-write operation was attempted, so write permission remains unverified.

The proposed tag `archive-bot1d11l-results-v1` currently returns 404. The two local proposal assets still match:

| Asset | Bytes | SHA-256 |
|---|---:|---|
| `DEV02-BOT1D11L_RESULTS.zip` | 7,508,160 | `57d1f2cd7b7f0490bd8b6a9a0e74918bd6e0db96ac12c013d8043d8a9ea42c09` |
| `DEV02-BOT1D11L_RESULTS.manifest.json` | 39,283 | `6bb64edf712dc11a62d1374b939c5c6f7426443792108b6b8e26f1f2eb346da2` |

This sample represents 82 original paths / 36,067,110 bytes and had previously been restored with all original paths and hashes verified. The current checksum check confirms the proposed local files have not changed; it does not constitute a new archive restore.

## Limits, retention, integrity, and cost

GitHub’s [release documentation](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) documents up to 1,000 assets per release and requires each asset to be below 2 GiB; it documents no total-release-size or bandwidth limit. The proposed ZIP and manifest are far below the per-asset limit.

No automatic retention period or release-asset-specific price was identified in the reviewed public documentation. Mutable releases can be edited/deleted by maintainers. GitHub’s [immutable release guidance](https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases) describes protecting tags and assets after publication and generating a release attestation. No observed release was immutable, and account/organization settings, plan-specific billing, and a durable retention commitment could not be verified anonymously.

Recommendation: use a unique new tag only after the Director confirms immutable-release settings, release permission, account-plan cost/retention conditions, and an independent second recovery copy. Treat a GitHub Release as one distribution endpoint, not the sole archive of record.

## Proposed publication and independent retrieval procedure

No step below is authorized by this audit.

1. Director confirms immutable-release policy, release write access, account-plan billing/retention, and permission for a new tag.
2. Create the proposed tag at the approved source commit; prepare a draft release and attach only the ZIP and exact manifest.
3. Verify both local asset SHA-256 values and sizes before publishing. Publish only after all assets are present; confirm the release is reported immutable and its attestation identifies the intended tag, commit, and assets.
4. From an independent fresh directory/account context, download both assets:

   ```powershell
   gh release download archive-bot1d11l-results-v1 `
     --repo vrocchino45-eng/BLOB-HOST-CORE `
     --pattern 'DEV02-BOT1D11L_RESULTS*' `
     --dir <new-temporary-directory>
   ```

5. Recompute the two SHA-256 values and compare them to the published values before extraction.
6. Restore into a new empty temporary directory, preserving original repository-relative paths:

   ```powershell
   python docs/planning/dev-02/tools/restore_evidence.py `
     --archive <downloaded-zip> `
     --manifest <downloaded-manifest> `
     --destination <new-empty-directory>
   ```

7. Verify all 82 paths, byte lengths, and hashes; retain the retrieval log and a second independent copy. Keep all original repository paths and evidence until the Director approves any later migration.

**Decision required:** confirm settings, billing/retention, immutability, write permission, and independent recovery expectations before any publication or migration.
