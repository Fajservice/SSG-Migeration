const fs = require("node:fs");
const path = require("node:path");
const { createUsageMatcher, selectorCanMatch } = require("./css-usage.cjs");

const targets = [
  "/src/assets/main.css",
  "/src/assets/custom.css",
  "/src/Components/ServicePageSections/ServicePageSections.css",
  "/src/Components/ServicePageSections/ServicePageSectionsBase.css",
  "/bootstrap/dist/css/bootstrap-grid.min.css",
  "/bootstrap/dist/css/bootstrap-utilities.min.css",
];

module.exports = () => ({
  postcssPlugin: "faj-trim-unused-css",
  Once(root, { result }) {
    if (process.env.NODE_ENV !== "production" || process.env.FAJ_DISABLE_CSS_TRIM === "1") return;
    const file = (root.source?.input.file || "").replace(/\\/g, "/");
    if (!targets.some(target => file.endsWith(target))) return;

    const inventory = path.resolve(".generated/css-usage.json");
    if (!fs.existsSync(inventory)) throw new Error("Run node scripts/sync-service-paths.mjs before the production build.");
    result.messages.push({ type: "dependency", plugin: "faj-trim-unused-css", file: inventory });
    const isUsed = createUsageMatcher(JSON.parse(fs.readFileSync(inventory, "utf8")));
    root.walkRules(rule => {
      const selectors = rule.selectors.filter(selector => selectorCanMatch(selector, isUsed));
      if (!selectors.length) rule.remove();
      else rule.selectors = selectors;
    });
    root.walkAtRules(rule => {
      if (rule.nodes?.length === 0) rule.remove();
    });
  },
});
module.exports.postcss = true;
