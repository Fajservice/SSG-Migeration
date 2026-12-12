import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import usageTools from "./css-usage.cjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const usage = usageTools.collectCssUsage(root, {
  entries: ["src/screens/AcServiceInDubai.jsx"],
  includePublicData: false,
});
const isUsed = usageTools.createUsageMatcher(usage);
const sources = ["ServicePageSectionsBase.css", "ServicePageSections.css"];
let css = "/* Generated from the shared section styles; edit the source styles. */\n";
for (const name of sources) {
  const source = new URL(`../src/Components/ServicePageSections/${name}`, import.meta.url);
  const tree = postcss.parse(await readFile(source, "utf8"), { from: fileURLToPath(source) });
  tree.walkAtRules("import", rule => rule.remove());
  tree.walkRules(rule => {
    const selectors = rule.selectors.filter(selector => usageTools.selectorCanMatch(selector, isUsed));
    if (selectors.length) rule.selectors = selectors;
    else rule.remove();
  });
  tree.walkAtRules(rule => { if (rule.nodes?.length === 0) rule.remove(); });
  css += tree.toString() + "\n";
}
const output = new URL("../.generated/ac-service.css", import.meta.url);
await mkdir(new URL("../.generated/", import.meta.url), { recursive: true });
if (await readFile(output, "utf8").catch(() => "") !== css) await writeFile(output, css);
console.log(`AC service styles: ${usage.sourceFiles} reachable source files.`);
