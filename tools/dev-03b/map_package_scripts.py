#!/usr/bin/env python3
"""Build a static dependency map for package.json scripts without executing them."""

import json
import re
from collections import deque
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
PACKAGE_PATH = ROOT / "package.json"
OUTPUT_PATH = ROOT / "docs" / "planning" / "dev-03b" / "OPTIONAL-SCRIPT-MAP.json"

COMMAND_PATH_RE = re.compile(
    r"(?<![\w./-])((?:[\w.-]+[\\/])*[\w.-]+\.(?:mjs|cjs|js|py))(?=$|[\s\"';&|])"
)
ALIAS_RE = re.compile(r"\bnpm\s+run\s+([A-Za-z0-9:_-]+)")
IMPORT_RE = re.compile(
    r"""(?:\bfrom\s*|\bimport\s*\(?\s*|\brequire\s*\(\s*)["']([^"']+)["']"""
)
FS_CALL_RE = re.compile(
    r"""(?:\b(?:readFileSync|readFile|statSync|existsSync|accessSync|readdirSync|writeFileSync|createReadStream)\s*\(\s*(?:new\s+URL\s*\(\s*)?)["'`]([^"'`]+)["'`]"""
)
DYNAMIC_IO_RE = re.compile(
    r"\b(?:readFileSync|readFile|statSync|existsSync|accessSync|readdirSync|writeFileSync|createReadStream)\s*\("
)
EXTENSIONS = (".js", ".mjs", ".cjs", ".json", ".node")
NODE_BUILTINS = {
    "assert",
    "buffer",
    "child_process",
    "crypto",
    "events",
    "fs",
    "http",
    "https",
    "module",
    "os",
    "path",
    "process",
    "readline",
    "stream",
    "timers",
    "url",
    "util",
    "vm",
    "worker_threads",
    "zlib",
}


def relative(path):
    try:
        return path.resolve().relative_to(ROOT).as_posix()
    except ValueError:
        return None


def resolve_file(specifier, base):
    raw = Path(specifier.replace("\\", "/"))
    if raw.is_absolute():
        candidate = raw
    elif specifier.startswith(("./", "../")):
        candidate = base / raw
    else:
        candidate = ROOT / raw

    candidates = [candidate]
    if not candidate.suffix:
        candidates.extend(Path(str(candidate) + ext) for ext in EXTENSIONS)
        candidates.extend(candidate / ("index" + ext) for ext in EXTENSIONS)
    for path in candidates:
        if path.is_file():
            return path.resolve()
    if candidate.is_dir():
        return candidate.resolve()
    return candidate.resolve()


def package_name(specifier):
    parts = specifier.split("/")
    return "/".join(parts[:2]) if specifier.startswith("@") else parts[0]


def main():
    package = json.loads(PACKAGE_PATH.read_text(encoding="utf-8"))
    scripts = package.get("scripts", {})
    declared = set()
    for section in ("dependencies", "devDependencies", "optionalDependencies", "peerDependencies"):
        declared.update(package.get(section, {}))

    parsed = {}
    all_command_paths = set()
    generated_command_paths = set()
    for name, command in scripts.items():
        path_refs = sorted(set(COMMAND_PATH_RE.findall(command)))
        aliases = sorted(set(ALIAS_RE.findall(command)))
        parsed[name] = {
            "command": command,
            "pathReferences": path_refs,
            "aliases": aliases,
            "missingAliases": [alias for alias in aliases if alias not in scripts],
            "missingCommandFiles": [],
        }
        for ref in path_refs:
            path = resolve_file(ref, ROOT)
            rel = relative(path)
            if ref.replace("\\", "/").startswith("node_modules/"):
                generated_command_paths.add(ref.replace("\\", "/"))
            elif rel is None or not path.is_file():
                parsed[name]["missingCommandFiles"].append(ref)
            else:
                all_command_paths.add(rel)

    file_cache = {}
    unresolved = set()

    def scan_file(path):
        rel = relative(path)
        if rel is None:
            return {"imports": [], "fixtures": [], "packages": [], "dynamicIO": False}
        if rel in file_cache:
            return file_cache[rel]

        text = path.read_text(encoding="utf-8", errors="replace")
        imports = set()
        fixtures = set()
        packages = set()
        for specifier in IMPORT_RE.findall(text):
            if specifier.startswith((".", "/")):
                imported = resolve_file(specifier, path.parent)
                imported_rel = relative(imported)
                if imported_rel and imported.is_file():
                    imports.add(imported_rel)
                else:
                    unresolved.add(f"{rel}: import {specifier}")
            elif not specifier.startswith("node:"):
                name = package_name(specifier)
                if name not in NODE_BUILTINS:
                    packages.add(name)

        for specifier in FS_CALL_RE.findall(text):
            if any(char in specifier for char in ("*", "$", "{", "}")):
                unresolved.add(f"{rel}: dynamic fixture {specifier}")
                continue
            fixture = resolve_file(specifier, path.parent)
            fixture_rel = relative(fixture)
            if fixture_rel and (fixture.is_file() or fixture.is_dir()):
                fixtures.add(fixture_rel)
            else:
                unresolved.add(f"{rel}: missing fixture {specifier}")

        result = {
            "imports": sorted(imports),
            "fixtures": sorted(fixtures),
            "packages": sorted(packages),
            "dynamicIO": len(DYNAMIC_IO_RE.findall(text)) > len(FS_CALL_RE.findall(text)),
        }
        file_cache[rel] = result
        return result

    file_closures = {}
    for name, record in parsed.items():
        direct = []
        for ref in record["pathReferences"]:
            path = resolve_file(ref, ROOT)
            rel = relative(path)
            if rel and path.is_file():
                direct.append(rel)
        visited = set()
        queue = deque(direct)
        fixtures = set()
        packages = set()
        dynamic_io = False
        while queue:
            rel = queue.popleft()
            if rel in visited:
                continue
            visited.add(rel)
            result = scan_file(ROOT / Path(rel))
            fixtures.update(result["fixtures"])
            packages.update(result["packages"])
            dynamic_io = dynamic_io or result["dynamicIO"]
            queue.extend(dep for dep in result["imports"] if dep not in visited)
        visited.update(fixtures)
        missing_packages = sorted(name for name in packages if name not in declared)
        file_closures[name] = {
            "entrypoints": sorted(set(direct)),
            "localImports": sorted(visited - set(direct) - fixtures),
            "literalFixtures": sorted(fixtures),
            "externalPackages": sorted(packages),
            "undeclaredPackages": missing_packages,
            "dynamicFileAccess": dynamic_io,
        }

    results = {}
    for name, record in parsed.items():
        queue = deque(record["aliases"])
        alias_closure = set()
        while queue:
            alias = queue.popleft()
            if alias in alias_closure or alias not in scripts:
                continue
            alias_closure.add(alias)
            queue.extend(parsed[alias]["aliases"])
        closure_names = [name, *sorted(alias_closure)]
        results[name] = {
            **record,
            "transitiveAliases": sorted(alias_closure),
            "fileDependencies": sorted(
                {
                    path
                    for alias in closure_names
                    for field in ("entrypoints", "localImports", "literalFixtures")
                    for path in file_closures[alias][field]
                }
            ),
            "externalPackages": sorted(
                {
                    package_name
                    for alias in closure_names
                    for package_name in file_closures[alias]["externalPackages"]
                }
            ),
            "dynamicFileAccess": any(file_closures[alias]["dynamicFileAccess"] for alias in closure_names),
        }

    missing_files = sorted(
        {
            ref
            for record in parsed.values()
            for ref in record["missingCommandFiles"]
        }
    )
    missing_aliases = sorted(
        {
            alias
            for record in parsed.values()
            for alias in record["missingAliases"]
        }
    )
    summary = {
        "packageScripts": len(scripts),
        "distinctCommandFileReferences": len(
            {ref for record in parsed.values() for ref in record["pathReferences"]}
        ),
        "existingCommandFiles": len(all_command_paths),
        "generatedDependencyCommandFiles": len(generated_command_paths),
        "missingCommandFiles": len(missing_files),
        "npmScriptAliases": len(
            {alias for record in parsed.values() for alias in record["aliases"]}
        ),
        "missingAliases": len(missing_aliases),
        "filesScannedForLocalImports": len(file_cache),
        "unresolvedLocalDependencies": len(unresolved),
        "scriptsWithDynamicFileAccess": sum(
            1 for value in file_closures.values() if value["dynamicFileAccess"]
        ),
        "execution": "static only; no package script or test was run",
    }
    output = {
        "schemaVersion": 1,
        "sourceCommit": __import__("subprocess").check_output(
            ["git", "-C", str(ROOT), "rev-parse", "HEAD"], text=True
        ).strip(),
        "method": "package.json command references, npm aliases, static relative imports, and literal filesystem paths",
        "limitations": [
            "Computed paths, environment-dependent branches, subprocess behavior, and runtime-loaded data are unresolved unless literal.",
            "A mapped dependency does not establish that an obsolete script is currently mandatory.",
            "No script, test, or build was executed by this mapper.",
        ],
        "summary": summary,
        "unresolvedReferences": sorted(unresolved),
        "missingCommandFiles": missing_files,
        "generatedDependencyCommandFiles": sorted(generated_command_paths),
        "missingAliases": missing_aliases,
        "scripts": results,
    }
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(json.dumps(output, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"output": str(OUTPUT_PATH), **summary}, indent=2))


if __name__ == "__main__":
    main()
