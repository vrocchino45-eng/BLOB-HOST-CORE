import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../src", import.meta.url));
const ALLOWED_EXTERNAL_THIS_CALLS = new Set([
  "loadRecipeData"
]);
const OPEN_TO_CLOSE = new Map([
  ["(", ")"],
  ["[", "]"],
  ["{", "}"]
]);
const CLOSE_TO_OPEN = new Map([...OPEN_TO_CLOSE].map(([open, close]) => [close, open]));

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const stat = statSync(path);
    if (stat.isDirectory()) out.push(...walk(path));
    else if (path.endsWith(".js")) out.push(path);
  }
  return out;
}

function maskNonCode(source) {
  const masked = source.split("");
  let state = "code";
  let quote = "";

  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    const next = source[index + 1];

    if (state === "code") {
      if (char === "/" && next === "/") {
        masked[index] = " ";
        masked[index + 1] = " ";
        index += 1;
        state = "line-comment";
      } else if (char === "/" && next === "*") {
        masked[index] = " ";
        masked[index + 1] = " ";
        index += 1;
        state = "block-comment";
      } else if (char === "'" || char === '"' || char === "`") {
        masked[index] = " ";
        quote = char;
        state = "quoted";
      }
      continue;
    }

    if (char !== "\n" && char !== "\r") masked[index] = " ";
    if (state === "line-comment") {
      if (char === "\n" || char === "\r") state = "code";
    } else if (state === "block-comment") {
      if (char === "*" && next === "/") {
        masked[index + 1] = " ";
        index += 1;
        state = "code";
      }
    } else if (state === "quoted") {
      if (char === "\\") {
        if (index + 1 < source.length) masked[++index] = source[index] === "\n" ? "\n" : " ";
      } else if (char === quote) {
        state = "code";
      }
    }
  }

  return masked.join("");
}

function findBalancedEnd(source, start) {
  const firstClose = OPEN_TO_CLOSE.get(source[start]);
  if (!firstClose) return -1;

  const stack = [firstClose];
  for (let index = start + 1; index < source.length; index += 1) {
    const char = source[index];
    if (OPEN_TO_CLOSE.has(char)) {
      stack.push(OPEN_TO_CLOSE.get(char));
    } else if (CLOSE_TO_OPEN.has(char)) {
      if (stack.pop() !== char) return -1;
      if (stack.length === 0) return index;
    }
  }
  return -1;
}

function splitTopLevel(source, start, end, delimiter = ",") {
  const parts = [];
  const stack = [];
  let partStart = start;

  for (let index = start; index < end; index += 1) {
    const char = source[index];
    if (OPEN_TO_CLOSE.has(char)) stack.push(OPEN_TO_CLOSE.get(char));
    else if (CLOSE_TO_OPEN.has(char)) {
      if (stack.pop() !== char) return [];
    } else if (char === delimiter && stack.length === 0) {
      parts.push([partStart, index]);
      partStart = index + 1;
    }
  }

  if (stack.length > 0) return [];
  parts.push([partStart, end]);
  return parts;
}

function findTopLevelToken(source, token) {
  const stack = [];
  for (let index = 0; index <= source.length - token.length; index += 1) {
    const char = source[index];
    if (stack.length === 0 && source.startsWith(token, index)) return index;
    if (OPEN_TO_CLOSE.has(char)) stack.push(OPEN_TO_CLOSE.get(char));
    else if (CLOSE_TO_OPEN.has(char)) {
      if (stack.pop() !== char) return -1;
    }
  }
  return -1;
}

function parseObjectProperties(masked, open, close) {
  const properties = new Map();
  for (const [start, end] of splitTopLevel(masked, open + 1, close)) {
    const colon = findTopLevelToken(masked.slice(start, end), ":");
    if (colon < 0) continue;

    const keyText = masked.slice(start, start + colon).trim();
    const keyMatch = /^([A-Za-z_$][\w$]*)$/.exec(keyText);
    if (!keyMatch) continue;

    const valueStart = start + colon + 1;
    properties.set(keyMatch[1], { masked: masked.slice(valueStart, end) });
  }
  return properties;
}

function isCallableExpression(value) {
  const expression = value.masked.trim();
  return /^(?:async\s+)?function\b/.test(expression)
    || /^(?:async\s+)?(?:[A-Za-z_$][\w$]*|\([^()]*\))\s*=>/.test(expression);
}

function constructorInjections(masked, classRegion) {
  const body = masked.slice(classRegion.bodyStart, classRegion.bodyEnd);
  const constructorMatch = /\bconstructor\s*\(\s*\{([\s\S]*?)\}\s*\)\s*\{/m.exec(body);
  if (!constructorMatch) return new Set();

  const headerStart = classRegion.bodyStart + constructorMatch.index;
  const paramsOpen = masked.indexOf("{", headerStart + constructorMatch[0].indexOf("("));
  const paramsClose = findBalancedEnd(masked, paramsOpen);
  if (paramsOpen < 0 || paramsClose < 0) return new Set();

  const bindings = new Map();
  for (const [start, end] of splitTopLevel(masked, paramsOpen + 1, paramsClose)) {
    const parameter = masked.slice(start, end).trim();
    const match = /^([A-Za-z_$][\w$]*)(?:\s*:\s*([A-Za-z_$][\w$]*))?(?:\s*=\s*[\s\S]*)?$/.exec(parameter);
    if (match) bindings.set(match[2] ?? match[1], match[1]);
  }

  const bodyOpen = headerStart + constructorMatch[0].lastIndexOf("{");
  const bodyClose = findBalancedEnd(masked, bodyOpen);
  if (bodyClose < 0) return new Set();

  const assignments = new Set();
  const assignmentRegex = /\bthis\.([A-Za-z_$][\w$]*)\s*=\s*([A-Za-z_$][\w$]*)\b/g;
  const constructorBody = masked.slice(bodyOpen + 1, bodyClose);
  for (const match of constructorBody.matchAll(assignmentRegex)) {
    if (bindings.has(match[2])) assignments.add(match[1]);
  }
  return assignments;
}

function findClasses(masked) {
  const classes = [];
  const classRegex = /\bclass\s+([A-Za-z_$][\w$]*)\b/g;
  for (const match of masked.matchAll(classRegex)) {
    const bodyStart = masked.indexOf("{", match.index + match[0].length);
    const bodyEnd = findBalancedEnd(masked, bodyStart);
    if (bodyStart < 0 || bodyEnd < 0) continue;

    const region = {
      name: match[1],
      start: match.index,
      bodyStart,
      bodyEnd: bodyEnd + 1,
      injectedCallbacks: new Set()
    };
    region.constructorInjections = constructorInjections(masked, region);
    classes.push(region);
  }
  return classes;
}

function findConstructionSites(masked, classNames) {
  const sites = new Map([...classNames].map((name) => [name, []]));
  const constructionRegex = /\bnew\s+([A-Za-z_$][\w$]*)\s*\(/g;
  for (const match of masked.matchAll(constructionRegex)) {
    const className = match[1];
    if (!sites.has(className)) continue;

    const openParen = match.index + match[0].lastIndexOf("(");
    let argumentStart = openParen + 1;
    while (/\s/.test(masked[argumentStart] ?? "")) argumentStart += 1;

    if (masked[argumentStart] !== "{") {
      sites.get(className).push(null);
      continue;
    }

    const objectEnd = findBalancedEnd(masked, argumentStart);
    if (objectEnd < 0) {
      sites.get(className).push(null);
      continue;
    }

    let closeParen = objectEnd + 1;
    while (/\s/.test(masked[closeParen] ?? "")) closeParen += 1;
    if (masked[closeParen] !== ")") {
      sites.get(className).push(null);
      continue;
    }
    sites.get(className).push(parseObjectProperties(masked, argumentStart, objectEnd));
  }
  return sites;
}

function qualifyInjectedCallbacks(sourceRecords) {
  const classes = sourceRecords.flatMap(({ path, masked }) =>
    findClasses(masked).map((region) => ({ ...region, filePath: path })));
  const definitionsByName = new Map();
  for (const classRegion of classes) {
    definitionsByName.set(classRegion.name, (definitionsByName.get(classRegion.name) ?? 0) + 1);
  }

  const classNames = new Set(classes.map(({ name }) => name));
  const constructionSites = new Map([...classNames].map((name) => [name, []]));
  for (const { masked } of sourceRecords) {
    const sites = findConstructionSites(masked, classNames);
    for (const [name, entries] of sites) constructionSites.get(name).push(...entries);
  }

  for (const classRegion of classes) {
    if (definitionsByName.get(classRegion.name) !== 1) continue;
    const sites = constructionSites.get(classRegion.name) ?? [];
    if (sites.length === 0 || sites.some((site) => site === null)) continue;

    for (const property of classRegion.constructorInjections) {
      if (sites.every((site) => isCallableExpression(site.get(property) ?? { masked: "" }))) {
        classRegion.injectedCallbacks.add(property);
      }
    }
  }
  return classes;
}

function classForOffset(classes, offset) {
  return classes
    .filter((region) => region.start <= offset && offset < region.bodyEnd)
    .sort((left, right) => (left.bodyEnd - left.start) - (right.bodyEnd - right.start))[0];
}

export function auditDirectory(root = ROOT) {
  const files = walk(root);
  const sourceRecords = files.map((path) => {
    const source = readFileSync(path, "utf8");
    return { path, source, masked: maskNonCode(source) };
  });
  const classes = qualifyInjectedCallbacks(sourceRecords);
  const classesByFile = new Map();
  for (const region of classes) {
    const entries = classesByFile.get(region.filePath) ?? [];
    entries.push(region);
    classesByFile.set(region.filePath, entries);
  }

  const findings = [];
  for (const record of sourceRecords) {
    const methods = new Set();
    const methodRegex = /^\s{2}(?:async\s+)?([A-Za-z_$][\w$]*)\s*\(/gm;
    for (const match of record.masked.matchAll(methodRegex)) methods.add(match[1]);

    const calls = new Map();
    const callRegex = /this\.([A-Za-z_$][\w$]*)\s*\(/g;
    for (const match of record.masked.matchAll(callRegex)) {
      const offsets = calls.get(match[1]) ?? [];
      offsets.push(match.index);
      calls.set(match[1], offsets);
    }

    const fileClasses = classesByFile.get(record.path) ?? [];
    const missing = [...calls]
      .filter(([name]) => !methods.has(name))
      .filter(([name]) => !ALLOWED_EXTERNAL_THIS_CALLS.has(name))
      .filter(([name, offsets]) => !offsets.every((offset) => {
        const owner = classForOffset(fileClasses, offset);
        return owner?.injectedCallbacks.has(name) === true;
      }))
      .map(([name]) => name)
      .sort();

    if (missing.length > 0) {
      findings.push({
        file: relative(root, record.path).split(sep).join("/"),
        missing
      });
    }
  }
  return findings;
}

function runAudit() {
  const findings = auditDirectory();
  for (const finding of findings) {
    console.error(`Undefined this.method() calls in src/${finding.file}:`);
    for (const name of finding.missing) console.error(`  - this.${name}()`);
  }
  if (findings.length > 0) process.exitCode = 1;
  else console.log("Undefined this.method() audit passed.");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runAudit();
}
