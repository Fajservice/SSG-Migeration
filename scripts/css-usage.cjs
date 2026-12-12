const fs = require("node:fs");
const path = require("node:path");

function collectCssUsage(projectRoot, { entries, includePublicData = true } = {}) {
  const tokens = new Set();
  // Legacy AC pricing rows derive these classes from tonnage labels.
  const prefixes = new Set(["Ton-"]);
  const suffixes = new Set();
  const visited = new Set();

  function addSource(source) {
    for (const token of source.match(/[A-Za-z_][A-Za-z0-9_-]*/g) || []) tokens.add(token);
    for (const match of source.matchAll(/([A-Za-z_][A-Za-z0-9_-]*)\$\{/g)) prefixes.add(match[1]);
    for (const match of source.matchAll(/["'`]([A-Za-z_][A-Za-z0-9_-]*[-_])["'`]\s*\+/g)) prefixes.add(match[1]);
    for (const match of source.matchAll(/\$\{[^}]*\}([-_][A-Za-z0-9_-]+)/g)) suffixes.add(match[1]);
  }

  function resolveImport(parent, specifier) {
    if (!specifier.startsWith(".") && !specifier.startsWith("@/")) return null;
    const base = specifier.startsWith("@/")
      ? path.resolve(projectRoot, "src", specifier.slice(2))
      : path.resolve(path.dirname(parent), specifier);
    for (const candidate of [base, ...[".js", ".jsx", ".ts", ".tsx", ".json"].map(ext => base + ext), ...["index.js", "index.jsx", "index.ts", "index.tsx"].map(name => path.join(base, name))]) {
      if (/\.(jsx?|tsx?|json)$/.test(candidate) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
    }
    return null;
  }

  function visit(file) {
    if (visited.has(file)) return;
    visited.add(file);
    const source = fs.readFileSync(file, "utf8");
    addSource(source);
    // Both static and literal dynamic imports; following unused imports is conservative.
    const imports = /(?:\b(?:import|export)\s+(?:[^;]*?\s+from\s*)?|\b(?:import|require)\s*\(\s*)["']([^"']+)["']/g;
    for (const match of source.matchAll(imports)) {
      const target = resolveImport(file, match[1]);
      if (target) visit(target);
    }
  }

  function walk(dir, callback) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(file, callback);
      else callback(file);
    }
  }
  if (entries) entries.forEach(file => visit(path.resolve(projectRoot, file)));
  else walk(path.join(projectRoot, "src/app"), file => { if (/\.(jsx?|tsx?)$/.test(file)) visit(file); });
  // Content fetched as JSON can contain HTML classes too.
  if (includePublicData) walk(path.join(projectRoot, "public/data"), file => { if (file.endsWith(".json")) addSource(fs.readFileSync(file, "utf8")); });
  return { tokens: [...tokens].sort(), prefixes: [...prefixes].sort(), suffixes: [...suffixes].sort(), sourceFiles: visited.size, files: [...visited] };
}

function createUsageMatcher(usage) {
  const tokens = new Set(usage.tokens);
  return name => tokens.has(name) || usage.prefixes.some(prefix => name.startsWith(prefix)) || usage.suffixes.some(suffix => name.endsWith(suffix));
}

function selectorCanMatch(selector, isUsed) {
  // Negation, selector lists inside functions, and escaped identifiers need a full
  // selector grammar. Keep them unchanged rather than guessing about their meaning.
  if (/\\|:(?:not|is|where|has)\(/.test(selector)) return true;
  const withoutAttributes = selector.replace(/\[[^\]]*\]/g, "");
  const classes = [...withoutAttributes.matchAll(/\.([A-Za-z_][A-Za-z0-9_-]*)/g)].map(match => match[1]);
  return classes.every(isUsed);
}

module.exports = { collectCssUsage, createUsageMatcher, selectorCanMatch };
