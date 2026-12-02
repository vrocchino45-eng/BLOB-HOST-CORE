# DEV-02B — Ignore-rule proposal

Do not install these rules until the Director reviews them against tracked historical inputs. They are intended only for machine-local generated output:

```gitignore
# Python and tool caches
__pycache__/
*.py[cod]
.pytest_cache/
.mypy_cache/
.ruff_cache/

# Local temporary output
/.tmp/
/scratch/
/test-results/
/playwright-report/
```

The existing rules already ignore `node_modules/`, `dist/`, `.vite/`, and `coverage/`. Do not add blanket patterns for `*.log`, `*.zip`, `*_EVIDENCE`, `*_RESULTS`, `*_BACKUP`, `*_PATCH`, `payload/`, or historical report names: those patterns can hide unique evidence, recovery sources, or test inputs. Review the existing broad `*.zip` rule before adding any future archive workflow; approved bundles need an explicit, tracked index and a deliberate storage location.

Ignoring a path does not establish that it is disposable. Regeneration, owner references, build reproducibility, and retained hashes remain required.
