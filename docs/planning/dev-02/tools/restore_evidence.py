#!/usr/bin/env python3
"""Safely restore a verified evidence archive to a new destination."""

import argparse
import hashlib
import json
import os
import shutil
import stat
import tempfile
import time
import zipfile
from pathlib import Path, PurePosixPath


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
        raise ValueError(f"Unsafe archive path: {text!r}")
    return path


def sha256_file(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def restore(archive_path, manifest_path, destination):
    archive_path = archive_path.resolve()
    manifest_path = manifest_path.resolve()
    destination = destination.resolve()
    if destination.exists():
        raise FileExistsError(f"Refusing to overwrite restore destination: {destination}")
    if sha256_file(archive_path) != json.loads(
        manifest_path.read_text(encoding="utf-8")
    )["archiveSha256"]:
        raise RuntimeError("Archive SHA-256 does not match the sidecar manifest.")

    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    entries = manifest["entries"]
    expected_names = sorted(entry["archivePath"] for entry in entries)
    for name in expected_names:
        checked_relative(name)

    destination.parent.mkdir(parents=True, exist_ok=True)
    temporary = Path(tempfile.mkdtemp(prefix=".dev02-restore-", dir=destination.parent))
    started = time.perf_counter_ns()
    try:
        with zipfile.ZipFile(archive_path, "r") as archive:
            names = archive.namelist()
            if len(names) != len(set(names)) or sorted(names) != expected_names:
                raise RuntimeError("Archive member set is duplicated or differs from manifest.")
            if archive.testzip() is not None:
                raise RuntimeError("Archive CRC check failed.")

            for entry in entries:
                member = entry["archivePath"]
                relative = checked_relative(member)
                target = (temporary / Path(*relative.parts)).resolve()
                if not target.is_relative_to(temporary):
                    raise RuntimeError(f"Archive member escapes destination: {member}")
                target.parent.mkdir(parents=True, exist_ok=True)
                digest = hashlib.sha256()
                size = 0
                with archive.open(member, "r") as source, target.open("wb") as output:
                    for chunk in iter(lambda: source.read(1024 * 1024), b""):
                        output.write(chunk)
                        digest.update(chunk)
                        size += len(chunk)
                if size != entry["bytes"] or digest.hexdigest() != entry["sha256"]:
                    raise RuntimeError(f"Restored content verification failed: {member}")
                os.chmod(target, entry["mode"])
                os.utime(target, ns=(entry["mtimeNs"], entry["mtimeNs"]))

            actual_names = sorted(
                item.relative_to(temporary).as_posix()
                for item in temporary.rglob("*")
                if item.is_file()
            )
            if actual_names != expected_names:
                raise RuntimeError("Restored file list differs from manifest.")

        os.replace(temporary, destination)
    except Exception:
        if temporary.exists():
            shutil.rmtree(temporary)
        raise

    elapsed_ms = (time.perf_counter_ns() - started) / 1_000_000
    return {
        "status": "PASS",
        "destination": str(destination),
        "filesRestored": len(entries),
        "archiveSha256": manifest["archiveSha256"],
        "allContentHashesMatch": True,
        "elapsedMs": elapsed_ms,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--archive", required=True, type=Path)
    parser.add_argument("--manifest", required=True, type=Path)
    parser.add_argument("--destination", required=True, type=Path)
    args = parser.parse_args()
    print(json.dumps(restore(args.archive, args.manifest, args.destination), indent=2))


if __name__ == "__main__":
    main()
