# FC04-B Director report

**Verdict** · Ready for joint engineering review with FC04-C. Connected organic↔primitive and Experience acceptance remain open.

**Mode** · Feel / Convergence. **Purpose** · Give the player direct control of aim and an attributable material release through the existing gameplay. **Source** · FC03-I2 `a87895a60217bc83433b60f0d3cef5d567088fd3`. **Engineering commit** · `ceabc5eccf49955a49577c2f6ca5cbd69587459a`. **Trial branch** · `candidate/fc04-b`.

The game now uses camera-pitched left-stick free flight globally. The existing movement owner still resolves environment, support, contact, rail and crossing. The same targeting owner accepts LB selection and stores an independent RB/right-stick aim while material is held. Releasing RB restores camera look and the direction remains latched. Aimed X release requests launch once. The material route owns authorization, custody, actual motion, contact and recovery.

The D-pad trial matches FC04-C's direction proposals. Up Host, Down Core, Left View, Right Relationships. The existing Status Page owns the modal. Closing waits for neutral input. View then A requests Near/Far, and Core then A uses existing authored focus/inspection. The legacy Status modal needs the FC04-C family presentation. Y remains a quick authored-focus/inspection path. See the [controller and ownership register](CONTROLLER-AND-OWNERSHIP.md) and [shared interface](INTERFACE.md).

## Mounted engineering evidence

| Witness | Result |
| --- | --- |
| Standard-pad Silt from its authored entry | Actual registration sequence, route contract and movement constraints. Normalized standard-pad actions steered from the existing mount, read pressure, opened ribs, and activated living material via native absorption. No post-entry pose writes. |
| Identity, carry, pull and push | `silt-grain-01`, generation 0, carried about 0.297 units. Held radius 1.0733 → 0.9653 on RT pull → 1.2453 on quick unarmed Pulse. |
| Independent direction and release | RB/right stick changed the aim while the camera stayed within 0.008 vector distance in the replay. Aim latched on neutral and shoulder release. One X-up launch, with route-local direction approximately (-0.9932, 0.1015, -0.0564) and actual release velocity (-0.6935, 0.0880, -0.1866) in simulation distance units per second. |
| Rejection and free motion | Undercharge and B during a charged attempt emitted no ordinary Pulse and retained custody. B held the canceled aim inactive until shoulder neutral. Twelve free-motion observations included a native velocity delta opposing travel. The free-space launch had no immediate impact recipient. |
| Recovery and accounting | The exact same ID/generation was retrieved. All eight conserved units remained. One existing observational disturbance receipt was issued, with zero transfer, progression credit or linked Host consequence. |
| Flight and modal control outside Silt | Non-Silt normalized standard pad plus the existing Status Page owner verified pitch-aware forward/reverse intent, no movement demand from right-stick look, no residual shoulder vertical axis, menu navigation and rearm, and View→A dispatch without world commitment. |

The earlier steering replay stopped 0.4055 units from the first rib with a 0.38-unit test waypoint. The passing replay uses a 0.60-unit approach waypoint within the authored owner range and still has to pass native pressure, brace and material gates. Gameplay ranges and physics were kept at the baseline values. See [mounted witness](MOUNTED-SILT-WITNESS.json).

## Tests

| Check | Executed result |
| --- | --- |
| Maintained command from FC03-I2 plus the two FC04 cases in the same script | **223/223 passed**, 221 inherited and 2 new. No failures or skips. |
| Focused FC04 rerun | **2/2 passed**. |
| C63 static Hub route contract | **5/5 passed**. |
| Production Vite build | **Passed**. The existing large-main-chunk advisory remains. |
| Browser | The Edge/Vite no-query probe did not establish live FC04 Surface gameplay. The initial probe returned no runtime reads. The retry Vite log showed port 4181 ready, but the loopback request and Edge CDP navigation timed out. This does not establish an application startup defect. |
| Full Surface → Scar → Hub → Silt → Hub; applied interface in Act V | Unqualified in this candidate. Mounted Silt, standalone browser and route-contract evidence cannot substitute for a continuous connected journey. |
| Browser JSON download and physical controller/audio/visual acceptance | No new saved interaction JSON or physical-controller acceptance was established. The session-export projection uses the existing observer; no human session was scheduled. |
| Historical exceptions | HC031C1 audio validator was an existing baseline exception recorded by FC03. Historical validators were outside this maintained gate. Audio source and calibration files are absent from this diff. |

Raw logs are retained locally. SHA-256 digests and exact file provenance are in the [changed-files manifest](CHANGED-FILES.json).

## Joint integration gate

- Wire FC04-C's modal families, primary HUD and large world-space aim/charge/release/impact cues. Resolve stale legacy control copy, redundant cues and the retained Y shortcut without giving the view gameplay ownership.
- Use a source-authored primitive Act V entry, physical material and surface, mount requirements and paired return with the same targeting, physical owner and telemetry contracts. Copilot's inspected `18d83d889f603cb720c3e81558acd461c14db240` provides visual and menu plans. [Five-act runtime requirements](FIVE-ACT-RUNTIME.md).
- Qualify one connected journey with ordinary input, including shared native contact/resistance and a free-space miss, and reconcile release/cancel instructions and visual attribution. Then request one combined human Experience gate after Director approval.

This candidate preserves the physical laws, 3→6→12, chemistry, supported motion, receipt ownership, original routes, calibrated audio, and historical refs. IN05 remains protected, IN06 isolated, M01 unqualified, V19 gated and Wave 16 unopened. No production admission or merge.

## Inspect locally

Use the existing dependency installation and `node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4177 --strictPort`. Open `http://127.0.0.1:4177/` with no query. The controller trial is active by default in the candidate. Run the [inherited suite](https://github.com/vrocchino45-eng/BLOB-HOST-CORE/blob/a87895a60217bc83433b60f0d3cef5d567088fd3/docs/planning/fc03-i2/TEST-RESULTS.md), which now also runs the two FC04 cases, or use `node --test --test-name-pattern FC04 scripts/testFC03P2MountedSiltEntry.mjs`.
