#!/usr/bin/env python3
"""Compare separate Git reads with one pinned-object batch read."""

import hashlib
import json
import statistics
import subprocess
import time
from pathlib import Path


FILES = [
    "docs/planning/dev-01/AGENTS-PROPOSAL.md",
    "docs/planning/dev-01/AUDIT.md",
    "docs/planning/dev-01/CURRENT-STATE.v1.json",
    "docs/planning/dev-01/DEPENDENCY-AND-QUALIFICATION.md",
    "docs/planning/dev-01/DEV-02-PROPOSED-ORDER.json",
    "docs/planning/dev-01/DIRECTOR-REPORT.md",
    "docs/planning/dev-01/EFFICIENCY-MEASUREMENTS.json",
    "docs/planning/dev-01/EVIDENCE-AND-PUBLICATION.md",
    "docs/planning/dev-01/REGRESSION-RULES.v1.json",
    "docs/planning/dev-01/WORK-ORDER.schema.v1.json",
    "docs/planning/dev-01/tools/workflow_preflight.py",
    "docs/planning/dev-01/tools/test-workflow-preflight.py",
]


def git(repo, *args, input_bytes=None):
    return subprocess.check_output(
        ["git", "-C", str(repo), "--no-optional-locks", *args], input=input_bytes
    )


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def batch_read(repo, oids):
    output = git(repo, "cat-file", "--batch", input_bytes=("\n".join(oids) + "\n").encode())
    result = []
    offset = 0
    for expected_oid in oids:
        end = output.index(b"\n", offset)
        header = output[offset:end].decode("ascii").split()
        if len(header) != 3 or header[0] != expected_oid or header[1] != "blob":
            raise RuntimeError(f"Unexpected cat-file header: {header}")
        size = int(header[2])
        start = end + 1
        data = output[start : start + size]
        if len(data) != size or output[start + size : start + size + 1] != b"\n":
            raise RuntimeError(f"Truncated batched blob {expected_oid}")
        result.append(data)
        offset = start + size + 1
    if offset != len(output):
        raise RuntimeError("Unparsed bytes remain after batched read.")
    return result


def main():
    import argparse

    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", required=True, type=Path)
    parser.add_argument("--commit", required=True)
    parser.add_argument("--rounds", default=5, type=int)
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args()

    oids = [
        git(args.repo, "rev-parse", f"{args.commit}:{path}").decode().strip()
        for path in FILES
    ]
    legacy_durations = []
    batch_durations = []
    legacy_hashes = None
    batch_hashes = None
    process_counts = {"legacy": [], "batch": []}
    byte_counts = {"legacy": [], "batch": []}

    for _ in range(args.rounds):
        start = time.perf_counter_ns()
        legacy = [
            git(args.repo, "show", f"{args.commit}:{path}") for path in FILES
        ]
        legacy_durations.append((time.perf_counter_ns() - start) / 1_000_000)
        start = time.perf_counter_ns()
        batched = batch_read(args.repo, oids)
        batch_durations.append((time.perf_counter_ns() - start) / 1_000_000)

        current_legacy_hashes = [sha256(data) for data in legacy]
        current_batch_hashes = [sha256(data) for data in batched]
        if current_legacy_hashes != current_batch_hashes:
            raise RuntimeError("Legacy and batched reads returned different bytes.")
        if legacy_hashes is not None and legacy_hashes != current_legacy_hashes:
            raise RuntimeError("Legacy retrieval changed between rounds.")
        legacy_hashes = current_legacy_hashes
        batch_hashes = current_batch_hashes
        process_counts["legacy"].append(len(FILES))
        process_counts["batch"].append(1)
        byte_counts["legacy"].append(sum(map(len, legacy)))
        byte_counts["batch"].append(sum(map(len, batched)))

    median_legacy = statistics.median(legacy_durations)
    median_batch = statistics.median(batch_durations)
    result = {
        "baseline": args.commit,
        "files": [
            {"path": path, "gitBlob": oid, "sha256": digest}
            for path, oid, digest in zip(FILES, oids, legacy_hashes)
        ],
        "rounds": args.rounds,
        "sameContentEveryRound": legacy_hashes == batch_hashes,
        "medianMilliseconds": {
            "legacy": median_legacy,
            "sharedBatch": median_batch,
            "reductionPercent": (1 - median_batch / median_legacy) * 100,
        },
        "subprocessesPerRound": {
            "legacy": statistics.median(process_counts["legacy"]),
            "sharedBatch": statistics.median(process_counts["batch"]),
        },
        "retrievedBytesPerRound": {
            "legacy": statistics.median(byte_counts["legacy"]),
            "sharedBatch": statistics.median(byte_counts["batch"]),
        },
        "timingsByRoundMs": {"legacy": legacy_durations, "sharedBatch": batch_durations},
        "measurementBoundary": (
            "Uses the same pinned local Git object store. Object IDs are resolved before "
            "timing as the shared receipt already pins exact blobs. Human interpretation, "
            "network, tests, and CI execution are excluded."
        ),
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({key: value for key, value in result.items() if key != "files"}, indent=2))


if __name__ == "__main__":
    main()
