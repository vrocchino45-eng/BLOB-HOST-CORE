# DEV-04A toolchain version currency

Snapshot date: 2026-12-04. This is a read-only comparison against official release pages and registries; no upgrade or compatibility test was performed.

| Component | Effective installed version | Latest verified stable | Support / compatibility note | Class |
|---|---:|---:|---|---|
| Windows 10 Pro | 22H2, build 19045 | Windows 10 support ended 2025-10-14 | ESU enrollment was not verified. Windows security support is a priority; no OS migration is authorized. | U4 |
| Visual Studio Code | 1.148.0, `C:\Program Files\Microsoft VS Code\Code.exe` | 1.149.0 | One additional per-user CLI installation path exists; version/use of that installation is unresolved. | U2 |
| Git for Windows | 2.55.0.windows.5 | 2.56.1.windows.2 | No compatibility problem demonstrated. | U2 |
| PowerShell | 7.6.10 | 7.7.0 | The qualified PowerShell extension is older than the Marketplace release; no update was applied. | U2 |
| GitHub CLI | Not found on PATH | Not assessed | No project use was established. | U7 |
| Windows Terminal CLI | `wt` not found on PATH | Not assessed | App installation could not be established in this environment. | U7 |
| Node.js, qualified | 22.23.5 | 22.23.5 | Supported LTS line; satisfies Vite 7.3.8's Node `^20.19.0 || >=22.12.0` requirement. Preserve this exact DEV-04A baseline. | U1 |
| Node.js, shell default | 24.14.0 | 24.23.0 | Separate from the qualified Node 22 process. Both are supported LTS lines, but only Node 22 has DEV-04A reproducibility evidence. | U2 |
| npm, qualified | 10.9.9 | 10.9.11 in the npm 10 line; 12.2.3 overall | npm 12.2.3 requires Node `^22.22.2 || ^24.15.0 || >=26.0.0`; qualified Node 22.23.5 meets that engine range, but no npm 12 test is authorized. | U2 |
| Python, qualified | 3.12.10 | 3.12.16 | Python 3.12 security support ends 2028-10. This exact installation is retained for qualification. | U2 |
| Python, shell default | 3.14.3 | 3.14.10 | Separate default interpreter; not the DEV-04A qualification interpreter. | U2 |
| Python, additional | 3.11.4 | 3.11 latest patch not verified | Registered interpreter; no BLOB dependency on it was established. Do not remove it in this audit. | U7 |
| pip in qualified Python | 25.0.1 | 26.3 | Exact-version OSV matches were returned; see the security register. Preserve the environment pending isolated remediation authorization. | U4 |
| Vite | 7.1.0 | 7.3.8 in Vite 7; 8.4.1 overall | Vite 7.1.0 has OSV advisory matches. Node 22.23.5 meets Vite 7.3.8's stated engine range. Vite 8 is a Rolldown-based major. | U4 |
| Three.js | 0.179.1 | 0.187.0 / r187 | No exact-version OSV match in the query. Rendering/API changes require staged visual and regression qualification. | U3 |
| Rollup | 4.62.0 | 4.69.3 | Transitive build dependency; update through an isolated Vite lockfile, not independently. | U5 |
| esbuild | 0.25.12 | 0.28.2 | Transitive build dependency. Vite 7.3.8 requires `^0.27.0 || ^0.28.0`; it will change in a Vite 7 test lock. | U5 |
| Playwright, Node lock | 1.62.1 (`BLOB_BOT_SERIES1`) | 1.65.2 | The subproject lock pins this version; its local `node_modules` package was not present. | U5 |
| Playwright, Python | 1.65.3 recorded in prior qualification evidence | 1.65.3 on PyPI | Not installed in the directly verified Python 3.12.10 interpreter. Current Playwright system requirements specify Windows 11+, while this host is Windows 10. | U5 |
| Microsoft Edge | 158.0.4370.45 | 158.0.4370.61 stable | A newer same-channel security release is published. No browser update was performed. | U4 |
| NVIDIA GTX 1070 Ti driver | 581.57 | Latest driver not verified | NVIDIA's Pascal security-update policy runs through October 2028; the vendor support page could not be independently retrieved in this audit. | U7 |
| Blender | Not found on PATH or the standard Program Files location checked | Not assessed | Installation elsewhere is not ruled out. | U7 |
| Chromium | Edge 158.0.4370.45; Playwright browser cache present | Cache's browser build IDs not reconciled here | Browser-cache size and location are recorded in the hardware profile. | U7 |
| DirectX | Feature level not independently measured | Not assessed | VS Code reports accelerated WebGL/WebGPU paths; this is not a game-specific DirectX/WebGL qualification. | U7 |

### Findings and decision boundary

- The qualified Node/npm/Python tuple remains the reproducibility authority. Do not substitute shell defaults merely because they are newer.
- Vite 7.3.8, Vite 8.4.1, Three.js 0.187.0, Node/npm changes, Python/pip changes, and extension updates are **proposals only**. All require isolated, source-pinned testing and Director approval.
- Latest-version comparisons are not a recommendation to install the newest release. Support, OS requirements, security fixes, plugin behavior, visual changes, and exact build reproducibility are separate gates.
- Windows 10 support status and the current Playwright Windows requirement are platform-level compatibility concerns. This audit did not upgrade Windows or infer ESU coverage.

### Authoritative sources

- Node release/support table: https://nodejs.org/en/about/previous-releases
- npm 12.2.3 engine metadata and npm package registry: https://registry.npmjs.org/npm/12.2.3
- Vite 7.3.8 metadata: https://registry.npmjs.org/vite/7.3.8
- Vite 8.4.1 release and Rolldown migration: https://github.com/vitejs/vite/releases/tag/v8.4.1 and https://vite.dev/blog/announcing-vite8
- Three.js r187 and migration guide: https://github.com/mrdoob/three.js/releases/tag/r187 and https://github.com/mrdoob/three.js/wiki/Migration-Guide
- Python support and current releases: https://www.python.org/downloads/
- Playwright package and system requirements: https://pypi.org/project/playwright/ and https://playwright.dev/docs/intro#system-requirements
- VS Code 1.149.0 and requirements: https://code.visualstudio.com/updates/v1_149 and https://code.visualstudio.com/docs/supporting/requirements
- PowerShell 7.7.0: https://github.com/PowerShell/PowerShell/releases/tag/v7.7.0
- Git for Windows releases: https://github.com/git-for-windows/git/releases
- Edge security releases: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnotes-security
- Windows 10 lifecycle and ESU: https://learn.microsoft.com/en-us/lifecycle/products/windows-10-home-and-pro and https://learn.microsoft.com/en-us/windows/whats-new/extended-security-updates
- NVIDIA product security policy: https://www.nvidia.com/en-us/security/
