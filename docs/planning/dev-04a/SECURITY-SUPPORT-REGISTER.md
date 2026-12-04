# DEV-04A security and support register

Observed 2026-12-04. This is a read-only dependency/version review. No automatic fix, install, lockfile change, or environment update was run.

## Advisory query method

The exact package names and versions from the root `package-lock.json`, `BLOB_BOT_SERIES1/package-lock.json`, and qualified Python's installed `pip` version were submitted as 68 package/version-only queries to the public OSV API. No source, lockfile contents, registry configuration, credentials, or private URLs were sent. OSV returned 30 matching records across five exact package/version pairs. The counts include duplicate ecosystem aliases; no severity was returned in the query response. A matching record establishes an advisory range match, not exploitability or runtime reachability.

The qualified Python 3.12.10 installation has `pip 25.0.1`; it does not have Playwright installed. The root lock and BOT1 lock were not modified. Candidate and BOT1 project roots have no `.npmrc`; effective npm registry queries returned the public npm registry, and a public registry request returned HTTP 200. A separate lockfile-origin inspection found 36 of 64 root resolved URLs use a non-public mirror; all 3 BOT1 resolved URLs use the public npm registry. The mirror host is omitted from this report. Public registry connectivity does not establish access to the mirror, so clean-install reproducibility remains unresolved; no registry credentials or config values were inspected or changed.

## Exact-version matches

| Package and locked/installed version | Advisory matches | Fixed versions indicated by OSV | Classification / handling |
|---|---|---|---|
| `vite@7.1.0` (direct) | GHSA-4w7w-66w2-5vf9; GHSA-587h-7wmj-h5pm; GHSA-698v-4r3x-3vcv; GHSA-93m4-6634-74q7; GHSA-9jrq-w75r-8gcw; GHSA-fx2h-pf6j-xcff; GHSA-g4jq-h2w9-997c; GHSA-jqfw-vq24-v9c3; GHSA-p9ff-h696-f583; GHSA-r825-w8mm-5pxw; GHSA-rq7h-c2jc-7f22; GHSA-v2wj-q39q-566r; GHSA-v6wh-96g9-6wx3 | Vite 7 fixes in the matching records extend through 7.3.7; registry verified 7.3.8 as the current Vite 7 release | **U4**. Candidate remediation is Vite 7.3.8 in a separate lockfile, then re-query and qualify. Do not expose dev/preview servers beyond the existing loopback binding. |
| `postcss@8.5.15` (transitive) | GHSA-fxqj-rqcc-2cmp; GHSA-r28c-9q8g-f849 | 8.5.23; 8.5.18 | **U4**. Resolve only through an isolated, integrity-checked dependency update. |
| `nanoid@3.3.12` (transitive) | GHSA-28wg-ghj8-5hjv; GHSA-2v37-7h3g-55p8 | 3.3.16; 3.3.18 | **U4**. Resolve only through an isolated dependency update. |
| `source-map-js@1.2.1` (transitive) | GHSA-68fv-2mgg-jv7q | 1.2.2 | **U4**. Resolve only through an isolated dependency update. |
| `pip@25.0.1` (qualified Python tool) | GHSA-4xh5-x5gv-qwph / PYSEC-2026-1795; GHSA-6vgw-5pg2-w6jp / PYSEC-2026-1796; GHSA-58qw-9mgm-455v / PYSEC-2026-2875; GHSA-jp4c-xjxw-mgf9 / PYSEC-2026-2876; GHSA-wf93-45jw-7689 / PYSEC-2026-196; GHSA-qwm4-qh6w-59xr / PYSEC-2026-3721 | 25.3, 26.0, 26.1, 26.1.2, and 26.2.0 across the six distinct issues; latest verified pip is 26.3 | **U4**. Preserve the qualified environment. A separate disposable Python environment and regression pass require Director approval. |

The six pip issue pairs are shown once each; OSV returned both GHSA and PYSEC records for the same underlying issues. Vite advisory details include Windows path/access-control cases as well as other server behaviors; the project's `dev` and `preview` scripts bind to `127.0.0.1`. That reduces network exposure but is not a fix and does not establish that all conditions are unreachable.

No exact-version records were returned for `three@0.179.1`, `playwright@1.62.1` (Node lock), or the other queried locked packages. This is not a guarantee of safety: advisory databases are incomplete and do not assess the full dependency execution path.

## Platform support priorities

- **Windows 10 22H2 / build 19045:** ordinary support ended 2025-10-14. ESU enrollment is unknown. Treat as **U4** pending a separately authorized supported-host plan; no OS change is authorized here.
- **Edge 158.0.4370.45:** Microsoft published 158.0.4370.61 stable security releases. Treat the older installed build as **U4**; update only after approval and browser qualification.
- **NVIDIA GTX 1070 Ti / driver 581.57:** the vendor describes security-update coverage for Pascal through October 2028; exact latest driver and installed ESU status were not verified. **U7**, not a claim of unsupported hardware.
- **Python 3.12.10:** security-supported through October 2028; latest patch 3.12.16 is available. Preserve the qualified interpreter until a separate test environment passes.
- **Node 22.23.5:** supported LTS; no exact runtime advisory query was performed because OSV package queries do not assess the Node.js runtime. Check Node's official security releases as part of future maintenance.

## Safe next action

Prioritize a Director-authorized isolated Vite 7.3.8 dependency-tree candidate because it remains within the current Vite major and addresses the observed Vite 7 advisory fix ranges. Separately test pip 26.3 and an Edge security update in disposable/approved environments. Re-run advisory queries against the resulting exact lock and tool versions, then qualify contract validation, full/sparse builds, current mandatory tests, browser startup, and regression coverage. No update is authorized by this register.

Sources: OSV query API https://google.github.io/osv.dev/api/ ; GitHub Advisory Database https://github.com/advisories ; npm audit data-flow note https://docs.npmjs.com/cli/v11/commands/npm-audit/ ; Node security releases https://nodejs.org/en/blog/vulnerability ; Windows 10 lifecycle https://learn.microsoft.com/en-us/lifecycle/products/windows-10-home-and-pro ; Edge security releases https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnotes-security ; NVIDIA product security https://www.nvidia.com/en-us/security/ .
