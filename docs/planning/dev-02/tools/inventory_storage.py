#!/usr/bin/env python3
"""Inventory a checkout and a pinned Git tree without reading file contents."""

import argparse
import json
import os
import subprocess
from collections import defaultdict
from pathlib import Path


def git(repo, *args):
    return subprocess.check_output(
        ["git", "-C", str(repo), "--no-optional-locks", *args]
    )


def classify(path):
    if path.lower().endswith((".zip", ".7z", ".tar", ".gz")):
        return "archive-package"
    top = path.split("/", 1)[0].lower()
    if top == ".git":
        return "git-metadata"
    if top == "node_modules":
        return "dependencies"
    if top in {"dist", "coverage", ".vite", "__pycache__", "playwright-report"}:
        return "generated-output-or-cache"
    if top in {"src", "public"}:
        return "runtime-source-or-assets"
    if top in {"scripts", "tests", "test", "fixtures"}:
        return "test-or-build-tools"
    if top in {"docs", "reference_docs", "reports"}:
        return "documentation"
    if top == "evidence" or "_evidence" in top or top.endswith("_results"):
        return "historical-evidence-or-test-results"
    if any(token in top for token in ("backup", "originals", "patch", "extract")):
        return "recovery-or-patch-package"
    return "other-or-unresolved"


def tracked_tree(repo, commit):
    output = git(repo, "ls-tree", "-r", "-l", "-z", "--full-tree", commit)
    rows = []
    for record in output.split(b"\0"):
        if not record:
            continue
        meta, raw_path = record.split(b"\t", 1)
        mode, object_type, oid, size_text = meta.decode("ascii").split(" ", 3)
        path = os.fsdecode(raw_path)
        size = int(size_text) if size_text != "-" else None
        rows.append(
            {"path": path, "mode": mode, "type": object_type, "oid": oid, "bytes": size}
        )

    blobs = [row for row in rows if row["type"] == "blob"]
    sizes_by_oid = {}
    paths_by_oid = defaultdict(list)
    by_category = defaultdict(lambda: {"files": 0, "bytes": 0})
    for row in blobs:
        sizes_by_oid[row["oid"]] = row["bytes"]
        paths_by_oid[row["oid"]].append(row["path"])
        bucket = by_category[classify(row["path"])]
        bucket["files"] += 1
        bucket["bytes"] += row["bytes"] or 0

    duplicate_groups = [
        {
            "gitBlob": oid,
            "bytes": sizes_by_oid[oid],
            "pathCount": len(paths),
            "paths": sorted(paths),
        }
        for oid, paths in paths_by_oid.items()
        if len(paths) > 1
    ]
    duplicate_groups.sort(
        key=lambda item: (-item["pathCount"], -(item["bytes"] or 0), item["gitBlob"])
    )
    largest = sorted(
        (row for row in blobs if row["bytes"] is not None),
        key=lambda row: (-row["bytes"], row["path"]),
    )[:30]
    unique_bytes = sum(sizes_by_oid.values())
    return {
        "commit": commit,
        "tree": git(repo, "rev-parse", f"{commit}^{{tree}}").decode().strip(),
        "trackedBlobFiles": len(blobs),
        "nonBlobEntries": len(rows) - len(blobs),
        "uniqueGitBlobs": len(sizes_by_oid),
        "logicalTrackedBytes": sum(row["bytes"] or 0 for row in blobs),
        "uniqueBlobBytes": unique_bytes,
        "repeatedBlobBytes": sum(row["bytes"] or 0 for row in blobs) - unique_bytes,
        "duplicateGroupCount": len(duplicate_groups),
        "duplicatePathCount": sum(
            group["pathCount"] - 1 for group in duplicate_groups
        ),
        "categories": dict(sorted(by_category.items())),
        "duplicateGroups": duplicate_groups,
        "largestTrackedFiles": largest,
    }


def filesystem_tree(root):
    root = Path(root).resolve()
    by_top = defaultdict(lambda: {"files": 0, "bytes": 0})
    by_category = defaultdict(lambda: {"files": 0, "bytes": 0})
    errors = []
    total_files = total_bytes = symlinks = 0

    def onerror(error):
        errors.append({"path": str(error.filename), "error": str(error)})

    for folder, dirs, files in os.walk(root, followlinks=False, onerror=onerror):
        dirs.sort()
        files.sort()
        for name in files:
            path = Path(folder, name)
            rel = path.relative_to(root).as_posix()
            try:
                info = path.lstat()
            except OSError as error:
                errors.append({"path": rel, "error": str(error)})
                continue
            size = info.st_size
            total_files += 1
            total_bytes += size
            symlinks += int(path.is_symlink())
            top = rel.split("/", 1)[0]
            by_top[top]["files"] += 1
            by_top[top]["bytes"] += size
            bucket = by_category[classify(rel)]
            bucket["files"] += 1
            bucket["bytes"] += size

    git_dir = Path(git(root, "rev-parse", "--path-format=absolute", "--git-common-dir").decode().strip())
    count_text = git(root, "count-objects", "-v")
    object_counts = {}
    for line in count_text.decode().splitlines():
        key, value = line.split(":", 1)
        object_counts[key] = value.strip()

    return {
        "root": str(root),
        "fileCount": total_files,
        "logicalBytes": total_bytes,
        "symlinkCount": symlinks,
        "topLevel": {
            key: value
            for key, value in sorted(
                by_top.items(), key=lambda item: (-item[1]["bytes"], item[0].lower())
            )
        },
        "categories": dict(sorted(by_category.items())),
        "gitCommonDir": str(git_dir),
        "gitCommonDirBytes": sum(
            item.stat().st_size
            for item in git_dir.rglob("*")
            if item.is_file() and not item.is_symlink()
        ),
        "gitObjectCounts": object_counts,
        "scanErrors": errors,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", required=True, type=Path)
    parser.add_argument("--commit", required=True)
    parser.add_argument("--additional-worktree", action="append", default=[], type=Path)
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args()

    result = {
        "measurementNote": (
            "Filesystem sizes are logical file lengths, not allocated disk blocks. "
            "Tracked duplicates use exact Git blob object IDs; filesystem scan reads "
            "metadata only."
        ),
        "filesystem": filesystem_tree(args.repo),
        "additionalWorktrees": [
            filesystem_tree(path) for path in args.additional_worktree
        ],
        "trackedTree": tracked_tree(args.repo, args.commit),
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(
        json.dumps(
            {
                "output": str(args.output.resolve()),
                "filesystemFiles": result["filesystem"]["fileCount"],
                "filesystemBytes": result["filesystem"]["logicalBytes"],
                "trackedFiles": result["trackedTree"]["trackedBlobFiles"],
                "trackedBytes": result["trackedTree"]["logicalTrackedBytes"],
                "uniqueBlobs": result["trackedTree"]["uniqueGitBlobs"],
                "duplicateGroups": result["trackedTree"]["duplicateGroupCount"],
                "gitCommonDirBytes": result["filesystem"]["gitCommonDirBytes"],
                "scanErrors": len(result["filesystem"]["scanErrors"]),
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
