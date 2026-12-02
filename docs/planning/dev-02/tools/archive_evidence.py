#!/usr/bin/env python3
"""Create and restore-test a path-preserving historical evidence ZIP bundle."""

import argparse
import hashlib
import json
import os
import stat
import subprocess
import tempfile
import time
import zipfile
from pathlib import Path, PurePosixPath


def git(repo, *args):
    return subprocess.check_output(
        ["git", "-C", str(repo), "--no-optional-locks", *args]
    )


def sha256_file(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def sha256_bytes(data):
    return hashlib.sha256(data).hexdigest()


def checked_relative(text):
    path = PurePosixPath(text)
    if (
        not text
        or path.is_absolute()
        or ".." in path.parts
        or "\\" in text
        or ":" in text
        or str(path) != text
    ):
        raise ValueError(f"Unsafe repository-relative path: {text!r}")
    return path


def tree_blobs(repo, commit, prefix):
    output = git(
        repo,
        "ls-tree",
        "-r",
        "-l",
        "-z",
        "--full-tree",
        commit,
        "--",
        prefix,
    )
    result = {}
    for record in output.split(b"\0"):
        if not record:
            continue
        meta, raw_path = record.split(b"\t", 1)
        mode, object_type, oid, size_text = meta.decode("ascii").split(" ", 3)
        if object_type != "blob":
            continue
        path = os.fsdecode(raw_path)
        result[path] = {"mode": mode, "gitBlob": oid, "bytes": int(size_text)}
    return result


def collect_files(repo, prefix, expected):
    base = (repo / prefix).resolve()
    if not base.is_dir():
        raise FileNotFoundError(f"Evidence family not found: {base}")
    files = []
    for folder, dirs, names in os.walk(base, followlinks=False):
        dirs.sort()
        names.sort()
        for name in names:
            path = Path(folder, name)
            if path.is_symlink() or not path.is_file():
                raise RuntimeError(f"Unsupported non-regular evidence entry: {path}")
            repo_path = path.relative_to(repo).as_posix()
            checked_relative(repo_path)
            if repo_path not in expected:
                raise RuntimeError(f"Untracked or unexpected source path: {repo_path}")
            info = path.stat()
            files.append(
                {
                    "sourcePath": repo_path,
                    "archivePath": repo_path,
                    "bytes": info.st_size,
                    "mode": stat.S_IMODE(info.st_mode),
                    "mtimeNs": info.st_mtime_ns,
                    "sha256": sha256_file(path),
                    "gitBlob": expected[repo_path]["gitBlob"],
                }
            )
    files.sort(key=lambda row: row["sourcePath"])
    if set(expected) != {row["sourcePath"] for row in files}:
        raise RuntimeError("The source family does not exactly match the pinned Git tree.")
    return files


def pack_and_restore(repo, commit, prefix, archive_path, manifest_path):
    repo = repo.resolve()
    prefix = checked_relative(prefix).as_posix()
    archive_path = archive_path.resolve()
    manifest_path = manifest_path.resolve()
    for target in (archive_path, manifest_path):
        if target.exists():
            raise FileExistsError(f"Refusing to overwrite existing output: {target}")
        target.parent.mkdir(parents=True, exist_ok=True)

    if git(repo, "status", "--porcelain=v1", "--", prefix).strip():
        raise RuntimeError(f"Source family has working-tree changes: {prefix}")
    git(repo, "diff", "--quiet", commit, "--", prefix)

    expected = tree_blobs(repo, commit, prefix)
    if not expected:
        raise RuntimeError(f"Pinned commit contains no files for {prefix}.")
    files = collect_files(repo, prefix, expected)
    original_bytes = sum(row["bytes"] for row in files)

    started = time.perf_counter_ns()
    with zipfile.ZipFile(
        archive_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9
    ) as archive:
        for row in files:
            source = repo / PurePosixPath(row["sourcePath"])
            archive.write(source, arcname=row["archivePath"])
    pack_ms = (time.perf_counter_ns() - started) / 1_000_000
    archive_bytes = archive_path.stat().st_size
    archive_hash = sha256_file(archive_path)

    restore_started = time.perf_counter_ns()
    with tempfile.TemporaryDirectory(prefix="dev02-restore-") as temp:
        restore_root = Path(temp).resolve()
        with zipfile.ZipFile(archive_path, "r") as archive:
            archive_names = sorted(archive.namelist())
            expected_names = sorted(row["archivePath"] for row in files)
            if archive_names != expected_names:
                raise RuntimeError("Archive member set differs from the exact source manifest.")
            for row in files:
                member_path = checked_relative(row["archivePath"])
                target = (restore_root / Path(*member_path.parts)).resolve()
                if not target.is_relative_to(restore_root):
                    raise RuntimeError(f"Archive member escapes restore root: {member_path}")
                target.parent.mkdir(parents=True, exist_ok=True)
                data = archive.read(row["archivePath"])
                if len(data) != row["bytes"] or sha256_bytes(data) != row["sha256"]:
                    raise RuntimeError(f"Archive payload hash mismatch: {row['archivePath']}")
                target.write_bytes(data)
                os.chmod(target, row["mode"])
                os.utime(target, ns=(row["mtimeNs"], row["mtimeNs"]))

            restored_paths = sorted(
                item.relative_to(restore_root).as_posix()
                for item in restore_root.rglob("*")
                if item.is_file()
            )
            if restored_paths != expected_names:
                raise RuntimeError("Restored file paths differ from the source manifest.")
            for row in files:
                restored = restore_root / Path(*PurePosixPath(row["archivePath"]).parts)
                if (
                    restored.stat().st_size != row["bytes"]
                    or sha256_file(restored) != row["sha256"]
                    or stat.S_IMODE(restored.stat().st_mode) != row["mode"]
                    or restored.stat().st_mtime_ns != row["mtimeNs"]
                ):
                    raise RuntimeError(f"Restoration verification failed: {row['sourcePath']}")
    restore_verify_ms = (time.perf_counter_ns() - restore_started) / 1_000_000

    manifest = {
        "schemaVersion": 1,
        "sourceCommit": commit,
        "sourcePrefix": prefix,
        "archiveSha256": archive_hash,
        "archiveBytes": archive_bytes,
        "originalBytes": original_bytes,
        "compressionRatio": archive_bytes / original_bytes if original_bytes else 0,
        "entryCount": len(files),
        "pathPolicy": "Archive members retain repository-relative source paths.",
        "restoreVerification": {
            "status": "PASS",
            "restoredPathCount": len(files),
            "contentHashesMatch": True,
            "fileModesMatch": True,
            "mtimeNsMatch": True,
            "temporaryRestoreRootDeletedAfterVerification": True,
            "elapsedMs": restore_verify_ms,
        },
        "entries": files,
    }
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    return {
        "archive": str(archive_path),
        "manifest": str(manifest_path),
        "archiveSha256": archive_hash,
        "entryCount": len(files),
        "originalBytes": original_bytes,
        "archiveBytes": archive_bytes,
        "compressionRatio": manifest["compressionRatio"],
        "spaceReductionPercent": (1 - manifest["compressionRatio"]) * 100,
        "packMs": pack_ms,
        "restoreAndVerifyMs": restore_verify_ms,
        "restoreStatus": "PASS",
        "allPathsAndHashesMatch": True,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", required=True, type=Path)
    parser.add_argument("--commit", required=True)
    parser.add_argument("--prefix", required=True)
    parser.add_argument("--archive", required=True, type=Path)
    parser.add_argument("--manifest", required=True, type=Path)
    parser.add_argument("--result", required=True, type=Path)
    args = parser.parse_args()

    result = pack_and_restore(
        args.repo, args.commit, args.prefix, args.archive, args.manifest
    )
    args.result.parent.mkdir(parents=True, exist_ok=True)
    args.result.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
