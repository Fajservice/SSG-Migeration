import { notFound } from "next/navigation";
import CatalogScreen from "./CatalogScreen";
import paths from "./service-paths.json";
import { getPageMetadata } from "./metadata";

const servicePaths = new Set(paths);

export function serviceParams() {
  return paths.map(path => ({ segments: path.slice("/services/".length, -1).split("/") }));
}

async function servicePath(params) {
  const { segments } = await params;
  const path = "/services/" + segments.map(decodeURIComponent).join("/") + "/";
  if (!servicePaths.has(path)) notFound();
  return path;
}

export async function servicePage(params) {
  return <CatalogScreen path={await servicePath(params)} />;
}

export async function serviceMetadata(params) {
  return getPageMetadata(await servicePath(params));
}
