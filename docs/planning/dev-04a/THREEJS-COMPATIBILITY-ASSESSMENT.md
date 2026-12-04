# Three.js compatibility assessment

## Baseline and static review

- Qualified runtime uses Three.js `0.179.1` (`r179`) with the unchanged DEV-04A source identity `e776bcd513e283f6f80bf2c07322e9253b4907b5`.
- Latest verified release is `0.187.0` (`r187`). The official migration guide recommends incremental upgrades for older projects.
- The runtime uses `THREE.WebGLRenderer`, `THREE.InstancedMesh`, and `THREE.MathUtils` in existing systems. A source scan found no references to legacy `THREE.Geometry`/`Face3`, `THREE.Math`, `BufferGeometry.addAttribute`, `outputEncoding`, `gammaOutput`, `sRGBEncoding`, `CubeUVReflectionMapping`, WebGPU renderers, or examples/addons loaders.
- No custom `ShaderMaterial`, post-processing composer, or Three.js loader import was found by the scoped source scan. This lowers, but does not eliminate, API migration surface.
- No exact-version OSV advisory match was returned for `three@0.179.1` in the package/version query. That is not a guarantee of safety.

## Release-change risk

The r179-to-r187 span crosses multiple renderer and API changes. Official migration notes include renamed/removed APIs around r180, WebGPU API deprecations and physically based material appearance changes around r181, and r187 changes to PMREM cube render-target behavior/removes `CubeUVReflectionMapping`. The searched code does not reference `CubeUVReflectionMapping` or an explicit PMREM API, but indirect behavior from Three.js internals can still change.

Focus regression checks on:

- WebGL renderer creation, WebGL2 context availability and startup fallback.
- Existing geometry/buffer and `InstancedMesh` ownership/disposal.
- Materials, lighting, transparency, tone/color management and visual output.
- Camera projection/raycast targeting and interaction boundaries.
- Texture loading, asset resolution and GPU memory behavior, even though no direct texture-loader imports were found.
- Cleanup/disposal and repeated region transitions for leaks or accumulated GPU resources.

The installed NVIDIA GTX 1070 Ti has 8 GiB VRAM; VS Code reports hardware-accelerated graphics and WebGL/WebGPU enabled. This does **not** prove the game's actual Edge renderer uses the same path or that all r187 requirements pass. Direct game WebGL2 capability and controlled GPU-memory/frame-time baselines were not collected.

## Conservative migration sequence

1. Keep r179 as the baseline and preserve the current candidate/source and screenshots.
2. MZ04: in a separate worktree, test Three.js updates in ten-release increments in line with the official guide; isolate this variable from Vite and Node changes.
3. At each step run the current contract and existing startup, movement, camera, region-transition, input, interaction, audio and Silt regressions. Add no new gameplay behavior.
4. Capture identical browser viewports and state, compare rendered output with a reviewed tolerance, then inspect materials/shaders and GPU resource lifecycle.
5. Do not enable WebGPU, change the renderer architecture, alter scene geometry/movement, or accept changed visual language as an incidental upgrade.
6. Require repeated runtime measurements on the same host/browser and a human visual review before any visual equivalence claim.

## Decision

Classify Three.js modernization as **U3 / major compatibility experiment**. No gameplay or renderer code was changed; no WebGPU migration is proposed; performance benefit is unproven.

Sources: Three.js r187 release https://github.com/mrdoob/three.js/releases/tag/r187 ; migration guide https://github.com/mrdoob/three.js/wiki/Migration-Guide ; registry metadata https://registry.npmjs.org/three/latest .
