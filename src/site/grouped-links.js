import { pageLoaders } from "./page-loaders.js";
import { SERVICE_LINK_CONFIG } from "../data/groupedInternalLinks.js";

// Merged duplicate area routes in next.config.mjs (never link to redirect sources).
const REDIRECTING_PATHS = new Set([
  "/services/air-conditioning-repair/coverage-area/al-bada/",
  "/services/air-conditioning-repair/coverage-area/dubai-international-financial-centre/",
  "/services/air-conditioning-repair/coverage-area/dubai-investments-park/",
  "/services/air-conditioning-repair/coverage-area/dubailand-the-villa-point/",
  "/services/air-conditioning-repair/coverage-area/impz/",
  "/services/air-conditioning-repair/coverage-area/international-media-and-production-zone/",
  "/services/air-conditioning-repair/coverage-area/jafza/",
  "/services/air-conditioning-repair/coverage-area/jebel-ali-dip/",
  "/services/air-conditioning-repair/coverage-area/jge/",
  "/services/air-conditioning-repair/coverage-area/jumeirah-beach-residence/",
  "/services/air-conditioning-repair/coverage-area/jumeirah-lake-towers/",
  "/services/home-appliances-repair/coverage-area/al-badaa/",
  "/services/home-appliances-repair/coverage-area/dip/",
  "/services/home-appliances-repair/coverage-area/dubai-investments-park/",
  "/services/home-appliances-repair/coverage-area/dubailand-mazaya-queue-point/",
  "/services/home-appliances-repair/coverage-area/impz/",
  "/services/home-appliances-repair/coverage-area/international-media-and-production-zone/",
  "/services/home-appliances-repair/coverage-area/jbr-dubai/",
  "/services/home-appliances-repair/coverage-area/jge/",
  "/services/home-appliances-repair/coverage-area/jumeirah-beach-residence/",
  "/services/home-appliances-repair/coverage-area/jumeirah-dubai/",
  "/services/home-appliances-repair/coverage-area/jumeirah-village-circle/",
  "/services/home-appliances-repair/coverage-area/jumeirah-village-triangle/",
  "/services/home-appliances-repair/coverage-area/the-villa/",
]);

function isLiveRoute(url) {
  return Object.hasOwn(pageLoaders, url) && !REDIRECTING_PATHS.has(url);
}

function buildAreaGroupsForService(servicePath, cfg) {
  if (!cfg.areaGroups || !cfg.areaHub) return [];
  return cfg.areaGroups
    .map((group) => {
      const links = Object.entries(group.areas)
        .map(([slug, label]) => ({
          slug,
          href: `${cfg.areaHub}${slug}/`,
          text: `${cfg.areaLabel} ${label}`,
        }))
        .filter((item) => isLiveRoute(item.href));
      return { id: group.id, name: group.name, links };
    })
    .filter((group) => group.links.length > 0);
}

function buildBrandGroupsForService(servicePath, cfg) {
  if (!cfg.brandGroups) return [];
  const base =
    servicePath === "/services/coffee-machine/"
      ? "/services/coffee-machine/brands/"
      : cfg.brandHub;

  return cfg.brandGroups
    .map((group) => {
      const links = Object.entries(group.brands)
        .map(([slug, label]) => ({
          slug,
          href: `${base}${slug}/`,
          text: `${label} ${cfg.brandLabel}`,
        }))
        .filter((item) => isLiveRoute(item.href));
      return { id: group.id, name: group.name, links };
    })
    .filter((group) => group.links.length > 0);
}

export function getGroupedLinksForPath(path) {
  for (const [servicePath, cfg] of Object.entries(SERVICE_LINK_CONFIG)) {
    if (path === servicePath) {
      return {
        mode: "service-main",
        areaHub: cfg.areaHub ? { href: cfg.areaHub, text: cfg.areaHubLabel } : null,
        brandHub: cfg.brandHub ? { href: cfg.brandHub, text: cfg.brandHubLabel } : null,
        areaGroups: buildAreaGroupsForService(servicePath, cfg),
        brandGroups: buildBrandGroupsForService(servicePath, cfg),
      };
    }

    if (cfg.areaHub && path === cfg.areaHub) {
      return {
        mode: "hub",
        heading: cfg.areaHubLabel,
        groups: buildAreaGroupsForService(servicePath, cfg),
      };
    }

    if (cfg.brandHub && path === cfg.brandHub && path !== servicePath) {
      return {
        mode: "hub",
        heading: cfg.brandHubLabel,
        groups: buildBrandGroupsForService(servicePath, cfg),
      };
    }

    if (cfg.areaHub && path.startsWith(cfg.areaHub) && path !== cfg.areaHub) {
      const groups = buildAreaGroupsForService(servicePath, cfg);
      const currentGroup = groups.find((g) => g.links.some((l) => l.href === path));
      if (!currentGroup) return null;
      return {
        mode: "detail",
        heading: `Other areas in ${currentGroup.name}`,
        upLink: { href: cfg.areaHub, text: cfg.areaHubLabel },
        links: currentGroup.links.filter((l) => l.href !== path),
      };
    }

    const brandBase =
      servicePath === "/services/coffee-machine/"
        ? "/services/coffee-machine/brands/"
        : cfg.brandHub;

    if (brandBase && path.startsWith(brandBase) && path !== brandBase) {
      const groups = buildBrandGroupsForService(servicePath, cfg);
      const currentGroup = groups.find((g) => g.links.some((l) => l.href === path));
      if (!currentGroup) return null;
      return {
        mode: "detail",
        heading: `Other ${currentGroup.name} brands we repair`,
        upLink: { href: cfg.brandHub, text: cfg.brandHubLabel },
        links: currentGroup.links.filter((l) => l.href !== path),
      };
    }
  }

  return null;
}
