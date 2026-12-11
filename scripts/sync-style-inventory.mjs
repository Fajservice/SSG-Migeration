import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import usageTools from "./css-usage.cjs";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const { files: _files, ...usage } = usageTools.collectCssUsage(projectRoot);
const target = new URL("../.generated/css-usage.json", import.meta.url);
const content = JSON.stringify(usage);
await mkdir(new URL("../.generated/", import.meta.url), { recursive: true });
const previous = await readFile(target, "utf8").catch(error => {
  if (error.code === "ENOENT") return "";
  throw error;
});
if (previous !== content) await writeFile(target, content);
console.log(`CSS inventory: ${usage.sourceFiles} reachable source files.`);
