import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { htmlToDOM } from "html-react-parser";

const buildDirectory = resolve(".next");
const htmlDirectory = join(buildDirectory, "server", "app");
const outputDirectory = join(buildDirectory, "device-html");
const internalRoutes = new Set(["/_global-error", "/_not-found"]);
const deviceProfiles = [
  { name: "desktop", media: "(min-width: 1200px)" },
  { name: "mobile", media: "(max-width: 1199px)" },
];

async function exportPage(pathname) {
  const relativePath = pathname.slice(1);
  const sourceFile = join(htmlDirectory, (relativePath || "index") + ".html");
  const document = await readFile(sourceFile, "utf8");
  const headTag = document.indexOf("<head>");
  const headStart = headTag + "<head>".length;
  const headEnd = document.indexOf("</head>", headStart);

  if (headTag === -1 || headEnd === -1) {
    throw new Error(`Generated HTML for ${pathname} is missing its document head.`);
  }

  const head = document.slice(headStart, headEnd);
  const preloadOffsets = htmlToDOM(head, { withStartIndices: true })
    .filter(node =>
      node.name === "link" &&
      node.attribs.rel === "preload" &&
      node.attribs.as === "image" &&
      !Object.hasOwn(node.attribs, "media")
    )
    .map(node => node.startIndex + "<link".length)
    .reverse();
  const pageDirectory = join(outputDirectory, relativePath);

  await mkdir(pageDirectory, { recursive: true });
  await Promise.all(deviceProfiles.map(({ name, media }) => {
    let deviceHead = head;
    for (const offset of preloadOffsets) {
      deviceHead = deviceHead.slice(0, offset) + ` media="${media}"` + deviceHead.slice(offset);
    }

    const html = document.slice(0, headStart) +
      `<!-- FAJ ${name} static HTML -->` + deviceHead +
      document.slice(headEnd);
    return writeFile(join(pageDirectory, `${name}.html`), html);
  }));
}

const manifest = JSON.parse(await readFile(join(buildDirectory, "prerender-manifest.json"), "utf8"));
const pages = Object.entries(manifest.routes)
  .filter(([pathname, route]) => route.routeType === "page" && !internalRoutes.has(pathname));

if (pages.length === 0) {
  throw new Error("No public prerendered pages were found for device HTML export.");
}

for (const [pathname] of pages) {
  await exportPage(pathname);
}

console.log(`Exported desktop and mobile HTML for ${pages.length} pages to .next/device-html.`);
