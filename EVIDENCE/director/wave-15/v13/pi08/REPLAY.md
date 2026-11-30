# Reproduce the original handoff observation

Use Node 24.14.0 and the locked candidate dependencies. Set up the exact candidate in a clean child directory named `pi08`. Place the observer beside it. From the checkout root, set `BLOB_W15_V13_HANDLING_TRACE` to an output path outside the checkout. Optionally set `BLOB_PI08_SYNCHRONIZED_REPORT` to a second output path to write the original synchronized contact record.

```
node --import file:///absolute/path/observe-handling.mjs --test --test-isolation=none --test-name-pattern "natural directed release pair|frozen reverse-order local handoff" --test-reporter=tap scripts/testPI08NativeAttachment.mjs
```

The external observer reads frames before and after the route's existing update; it forwards the unchanged update and inputs. The Windows preload argument requires an absolute file URL. The raw replay log and regular focused test outputs are retained separately. [Observer](observe-handling.mjs) · [candidate identity](CANDIDATE-MANIFEST.json)
