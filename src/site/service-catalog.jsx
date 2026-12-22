import GroupedInternalLinks from "../Components/Common/GroupedInternalLinks";
import PageStructuredData from "./PageStructuredData";
import { notFound } from "next/navigation";
import CatalogScreen from "./CatalogScreen";
import paths from "./service-paths.json";
import { getPageMetadata } from "./metadata";

const servicePaths = new Set(paths);

export function serviceParams() {
  // These frequently visited pages have direct routes, avoiding the catalog bundle.
  return paths.filter(path =>
    path !== "/services/air-conditioning-repair/ac-service/" &&
    path !== "/services/air-conditioning-repair/ac-annual-maintenance-contract/"
  )
    .map(path => ({ segments: path.slice("/services/".length, -1).split("/") }));
}

async function servicePath(params) {
  const { segments } = await params;
  const path = "/services/" + segments.map(decodeURIComponent).join("/") + "/";
  if (!servicePaths.has(path)) notFound();
  return path;
}

export async function servicePage(params) {
  const path = await servicePath(params);
  return <><PageStructuredData path={path} /><CatalogScreen path={path} /><GroupedInternalLinks path={path} /></>;
}

export async function serviceMetadata(params) {
  return getPageMetadata(await servicePath(params));
}
