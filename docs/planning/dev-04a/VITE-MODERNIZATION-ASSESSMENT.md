# Vite modernization assessment

## Current, verified baseline

- Runtime source identity: `e776bcd513e283f6f80bf2c07322e9253b4907b5`; DEV-04A candidate worktree at the start of this audit: `785b185a563baf21f4333b617dfd06603e2dd4ea`.
- Vite `7.1.0`, Three.js `0.179.1`, Node `22.23.5`, npm `10.9.9`.
- Root `package.json` has only `vite` and `three` as direct dependencies. No `vite.config.*` file or Vite plugin was found. The build is `node node_modules/vite/bin/vite.js build`; dev and preview bind to `127.0.0.1`.
- The app uses `import.meta.env.DEV` and two dynamic debug imports. No custom worker, source-map, plugin, or bundler options were found in the Vite config (no config exists) or the build script.
- The previous qualified full/sparse build pair each emitted 541 files / 5,536,183 bytes and matched per-file path, size, and SHA-256 manifests. Recorded wall times were 61.05 seconds full and 52.16 seconds sparse. These are historical, uncontrolled build timings, not runtime performance.
- The build emits the existing large-chunk advisory. No chunk restructuring or gameplay change is proposed.

## Supported Vite 7 option

The public npm registry currently reports **Vite 7.3.8** as the latest Vite 7 release and **8.4.1** as latest overall. Vite 7.3.8 metadata requires Node `^20.19.0 || >=22.12.0`; qualified Node 22.23.5 satisfies it. Node 20 is not an acceptable production target because it is EOL.

This is the preferred first modernization experiment: retain Vite major 7, make a new isolated candidate with a new lockfile, and verify that the advisory matches in `SECURITY-SUPPORT-REGISTER.md` are cleared. Vite 7.3.8 changes transitive build requirements: esbuild moves from `0.25.12` to `^0.27 || ^0.28`; Rollup remains on 4.x; PostCSS must advance to a patched 8.5.x release. Treat the complete new lock tree as the tested variable, not Vite in isolation.

Compatibility risk is lower than a major migration but not zero: output chunking, CSS/assets, dynamic debug imports, source maps, optimized dependency handling, and dev-server behavior can change. No project plugin currently adds a separate peer-compatibility constraint. Vite advisory matches currently affect `7.1.0`; this is also a security maintenance priority, not a performance claim.

## Rolldown-based major option

Vite 8.4.1 is the latest stable major verified from the npm registry. Vite 8 adopts Rolldown as its bundler rather than the existing Rollup/esbuild combination. The project reports broad plugin compatibility, not universal compatibility, and performance claims are vendor/project results rather than measurements for BLOB.

No custom Vite plugins or config were found, which limits one migration surface. The source still depends on Vite's normal asset graph, dynamic-import chunk boundaries, dev-server behavior, and exact production output semantics. MZ02 must therefore compare the full output manifest, browser smoke and runtime behavior; byte-for-byte identical bundles are not assumed as a requirement if generated names change, but any change must be understood and qualified.

## Required isolated checks

1. Keep the current `7.1.0` tree, contract, source commit, and accepted full/sparse manifests untouched as the baseline.
2. MZ01: test `7.3.8` on a separate candidate and lockfile using Node 22.23.5/npm 10.9.9 first. Confirm the new transitive graph and advisory status; then contract validation, full/sparse build, generated asset inventory, dev/preview loopback startup, page errors, browser tests, and all mandatory regressions.
3. If MZ01 passes, MZ02: repeat from the same source with `8.4.1`/Rolldown and isolate any output or plugin differences. Do not combine Node, Three.js, or Python changes in this candidate.
4. Compare repeated cold/warm builds on the same hardware/cache state; capture CPU, process memory, output size and build time. Do not claim a speedup from a single run.
5. Do not use the browser build identity mismatch (`HC-031W1` vs contract `HC-SILT-DEV03C`) as an upgrade test pass. Resolve the identity prerequisite under the existing qualification process before claiming gameplay/browser qualification.

## Decision

**No current manifest, lockfile, build config, server configuration, or runtime source was changed.** Vite 7.3.8 is a conservative, security-led experiment; Vite 8.4.1 is a separate major experiment. Both need Director approval, isolated lockfiles, repeatable build evidence, and regression qualification.

Sources: Vite 7.3.8 registry metadata https://registry.npmjs.org/vite/7.3.8 ; Vite 8.4.1 https://github.com/vitejs/vite/releases/tag/v8.4.1 ; Vite 8 announcement and migration notes https://vite.dev/blog/announcing-vite8 ; Vite engine requirements https://vite.dev/guide/ .
