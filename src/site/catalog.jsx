import GroupedInternalLinks from "../Components/Common/GroupedInternalLinks";
import PageStructuredData from "./PageStructuredData";
import { notFound } from "next/navigation";
import { getPageMetadata } from "./metadata";
import { pageLoaders } from "./page-loaders";

const ARABIC_SERVICE_PATH = "/services/air-conditioning-repair/تصليح-مكيفات-الهواء-خدمة-وصيانة-دبي/";

export function catalogParams(prefix) {
  return Object.keys(pageLoaders)
    .filter(path => path !== "/" && path !== "/services/" && path !== ARABIC_SERVICE_PATH && (
      prefix ? path.startsWith(prefix + "/") && path !== prefix + "/" :
        !path.startsWith("/services/") || path === "/services/"
    ))
    .map(path => ({ segments: path.slice(prefix.length + 1, -1).split("/") }));
}

async function catalogPath(params, prefix = "") {
  const { segments } = await params;
  const path = prefix + "/" + segments.map(decodeURIComponent).join("/") + "/";
  if (path === ARABIC_SERVICE_PATH || !Object.hasOwn(pageLoaders, path)) notFound();
  return path;
}

export async function catalogPage(params, prefix) {
  const path = await catalogPath(params, prefix);
  const { default: Page } = await pageLoaders[path]();
  return <><PageStructuredData path={path} /><Page /><GroupedInternalLinks path={path} /></>;
}

export async function catalogMetadata(params, prefix) {
  return getPageMetadata(await catalogPath(params, prefix));
}
