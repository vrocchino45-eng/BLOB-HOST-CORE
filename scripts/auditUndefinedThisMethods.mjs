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
    const part = masked.slice(start, end).trim();
    if (part.startsWith("...") || part.startsWith("[")) return null;

    const colon = findTopLevelToken(part, ":");
    if (colon < 0) {
      const shorthand = /^([A-Za-z_$][\w$]*)$/.exec(part);
      if (shorthand) properties.set(shorthand[1], { masked: shorthand[1] });
      continue;
    }

    const keyText = part.slice(0, colon).trim();
    const keyMatch = /^([A-Za-z_$][\w$]*)$/.exec(keyText);
    if (!keyMatch) return null;

    properties.set(keyMatch[1], { masked: part.slice(colon + 1) });
  }
  return properties;
}

function findExpressionEnd(masked, start) {
  const stack = [];
  for (let index = start; index < masked.length; index += 1) {
    const char = masked[index];
    if (stack.length === 0 && (char === ";" || char === "," || char === "\n" || char === "\r")) {
      return index;
    }
    if (OPEN_TO_CLOSE.has(char)) stack.push(OPEN_TO_CLOSE.get(char));
    else if (CLOSE_TO_OPEN.has(char)) {
      if (stack.pop() !== char) return -1;
    }
  }
  return stack.length === 0 ? masked.length : -1;
}

function topLevelConstBindings(masked) {
  const bindings = new Map();
  const declarationRegex = /^\s*(?:export\s+)?const\s+([A-Za-z_$][\w$]*)\s*=\s*/gm;
  const declarations = [...masked.matchAll(declarationRegex)];
  let cursor = 0;
  let braceDepth = 0;

  for (const declaration of declarations) {
    while (cursor < declaration.index) {
      if (masked[cursor] === "{") braceDepth += 1;
      else if (masked[cursor] === "}") braceDepth -= 1;
      cursor += 1;
    }
    if (braceDepth !== 0) continue;

    const valueStart = declaration.index + declaration[0].length;
    const valueEnd = findExpressionEnd(masked, valueStart);
    if (valueEnd < 0) continue;
    const value = masked.slice(valueStart, valueEnd).trim();
    if (bindings.has(declaration[1])) bindings.set(declaration[1], null);
    else bindings.set(declaration[1], value || null);
    cursor = valueEnd;
  }
  return bindings;
}

function isCallableExpression(value, bindings, seen = new Set()) {
  const expression = value.masked.trim();
  if (/^(?:async\s+)?function\b/.test(expression)
    || /^(?:async\s+)?(?:[A-Za-z_$][\w$]*|\([^()]*\))\s*=>/.test(expression)) return true;

  const identifier = /^([A-Za-z_$][\w$]*)$/.exec(expression)?.[1];
  if (!identifier || seen.has(identifier)) return false;
  const binding = bindings.get(identifier);
  if (typeof binding !== "string") return false;
  return isCallableExpression({ masked: binding }, bindings, new Set([...seen, identifier]));
}

function propertyWrites(masked) {
  const writes = new Map();
  const assignmentRegex = /\bthis\.([A-Za-z_$][\w$]*)\s*(\?\?=|\|\|=|&&=|\+=|-=|\*=|\/=|%=|=(?!=|>)|\+\+|--)/g;
  for (const match of masked.matchAll(assignmentRegex)) {
    const entries = writes.get(match[1]) ?? [];
    entries.push({ index: match.index, operator: match[2], end: match.index + match[0].length });
    writes.set(match[1], entries);
  }

  const mutationRegex = /(?:\+\+|--)\s*this\.([A-Za-z_$][\w$]*)\b|\bdelete\s+this\.([A-Za-z_$][\w$]*)\b/g;
  for (const match of masked.matchAll(mutationRegex)) {
    const property = match[1] ?? match[2];
    const entries = writes.get(property) ?? [];
    entries.push({ index: match.index, operator: "mutation", end: match.index + match[0].length });
    writes.set(property, entries);
  }
  return writes;
}

function isDirectConstructorAssignment(body, write, bindings, property) {
  if (write.operator !== "=") return false;

  const prefix = body.slice(0, write.index);
  const statementStart = Math.max(prefix.lastIndexOf(";"), prefix.lastIndexOf("{"), prefix.lastIndexOf("}")) + 1;
  if (prefix.slice(statementStart).trim()) return false;

  const stack = [];
  for (let index = 0; index < write.index; index += 1) {
    const char = body[index];
    if (OPEN_TO_CLOSE.has(char)) stack.push(OPEN_TO_CLOSE.get(char));
    else if (CLOSE_TO_OPEN.has(char) && stack.pop() !== char) return false;
  }
  if (stack.length !== 0) return false;

  const valueEnd = findExpressionEnd(body, write.end);
  if (valueEnd < 0) return false;
  const parameter = /^([A-Za-z_$][\w$]*)$/.exec(body.slice(write.end, valueEnd).trim())?.[1];
  return Boolean(parameter && bindings.get(parameter) === property);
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

  const constructorBody = masked.slice(bodyOpen + 1, bodyClose);
  const assignments = new Set();
  for (const [property, writes] of propertyWrites(constructorBody)) {
    if (writes.length === 1 && isDirectConstructorAssignment(constructorBody, writes[0], bindings, property)) {
      assignments.add(property);
    }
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

function findConstructionSites(masked, classNames, aliases, bindings) {
  const sites = new Map([...classNames].map((name) => [name, []]));
  const constructionRegex = /\bnew\s+([A-Za-z_$][\w$]*)\s*\(/g;
  for (const match of masked.matchAll(constructionRegex)) {
    const className = classNames.has(match[1]) ? match[1] : aliases.get(match[1]);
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
    const properties = parseObjectProperties(masked, argumentStart, objectEnd);
    sites.get(className).push(properties ? { properties, bindings } : null);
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
  for (const record of sourceRecords) {
    const aliases = new Map();
    for (const [alias, value] of record.bindings) {
      if (typeof value !== "string") continue;
      const target = /^([A-Za-z_$][\w$]*)$/.exec(value)?.[1];
      if (!target || alias === target) continue;
      if (definitionsByName.get(target) === 1) {
        aliases.set(alias, target);
      }
    }

    const sites = findConstructionSites(record.masked, classNames, aliases, record.bindings);
    for (const [name, entries] of sites) constructionSites.get(name).push(...entries);
  }

  for (const classRegion of classes) {
    if (definitionsByName.get(classRegion.name) !== 1) continue;
    const sourceRecord = sourceRecords.find(({ path }) => path === classRegion.filePath);
    const writes = propertyWrites(sourceRecord.masked.slice(classRegion.bodyStart, classRegion.bodyEnd));
    const sites = constructionSites.get(classRegion.name) ?? [];
    if (sites.length === 0 || sites.some((site) => site === null)) continue;

    for (const property of classRegion.constructorInjections) {
      if (writes.get(property)?.length !== 1) continue;
      if (sites.every((site) => isCallableExpression(site.properties.get(property) ?? { masked: "" }, site.bindings))) {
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
    const masked = maskNonCode(source);
    return { path, source, masked, bindings: topLevelConstBindings(masked) };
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
    const methodsByOwner = new Map();
    const fileClasses = classesByFile.get(record.path) ?? [];
    for (const classRegion of fileClasses) methodsByOwner.set(classRegion, new Set());
    const methodRegex = /^\s{2}(?:async\s+)?([A-Za-z_$][\w$]*)\s*\(/gm;
    for (const match of record.masked.matchAll(methodRegex)) {
      const owner = classForOffset(fileClasses, match.index);
      if (owner) methodsByOwner.get(owner).add(match[1]);
    }

    const calls = new Map();
    const callRegex = /this\.([A-Za-z_$][\w$]*)\s*\(/g;
    for (const match of record.source.matchAll(callRegex)) {
      const offsets = calls.get(match[1]) ?? [];
      offsets.push(match.index);
      calls.set(match[1], offsets);
    }

    const missing = [...calls]
      .filter(([name]) => !ALLOWED_EXTERNAL_THIS_CALLS.has(name))
      .filter(([name, offsets]) => !offsets.every((offset) => {
        const owner = classForOffset(fileClasses, offset);
        return owner !== undefined
          && (methodsByOwner.get(owner)?.has(name) === true || owner.injectedCallbacks.has(name) === true);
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
