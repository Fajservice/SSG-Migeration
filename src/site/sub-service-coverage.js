import paths from "./service-paths.json";
import { SITE_ORIGIN } from "../utils/schemaBuilders";

const uppercaseWords = new Set(["ac", "amc", "pcb", "mep", "jlt", "jbr", "jvc", "jvt", "dip", "dmcc", "difc", "dubai", "uae", "lg", "skm", "bbq"]);
function slugToTitle(slug) {
  return slug.split("-").filter(Boolean).map(word => {
    const lower = word.toLowerCase();
    return uppercaseWords.has(lower) && lower !== "dubai" ? lower.toUpperCase() : lower.charAt(0).toUpperCase() + lower.slice(1);
  }).join(" ");
}

function routeItems(prefix, { areas = false, excludeSage = false } = {}) {
  return paths.filter(path => path.startsWith(prefix) && path !== prefix && (!excludeSage || !path.includes("sage-coffee-machine")))
    .map(path => {
      let name = slugToTitle(path.split("/").filter(Boolean).at(-1));
      if (areas) name = name.replace(/^Ac Repair In /i, "").replace(/^Appliances Repair In /i, "");
      return { name, url: SITE_ORIGIN + path };
    });
}

const acAreas = routeItems("/services/air-conditioning-repair/coverage-area/", { areas: true });
const applianceAreas = routeItems("/services/home-appliances-repair/coverage-area/", { areas: true });
const acBrands = routeItems("/services/air-conditioning-repair/brands/");
const applianceBrands = routeItems("/services/home-appliances-repair/brands/", { excludeSage: true });
const coffeeBrands = [
  ...routeItems("/services/coffee-machine/brands/"),
  { name: "Sage", url: `${SITE_ORIGIN}/services/home-appliances-repair/brands/sage-coffee-machine-repair-and-service-in-dubai/` },
];
const vacuumBrands = [
  { name: "Ecovacs", url: `${SITE_ORIGIN}/services/home-appliances-repair/ecovacs-vacuum-cleaner-repair-and-service-in-dubai/` },
  { name: "Roborock", url: `${SITE_ORIGIN}/services/home-appliances-repair/roborock-vacuum-cleaner-repair-service-in-dubai/` },
  { name: "Dyson" }, { name: "Shark" }, { name: "Dreame" }, { name: "Xiaomi" },
];
const kitchenBrands = [
  { name: "Rational", url: `${SITE_ORIGIN}/services/kitchen-equipment-maintenance/rational-commercial-kitchen-equipment-repair-and-maintenance-service-dubai/` },
  { name: "Unox", url: `${SITE_ORIGIN}/services/kitchen-equipment-maintenance/unox-commercial-oven-repair-and-maintenance-service-dubai/` },
];

// Match the React route-schema grouping using the Next.js route inventory.
export function subServiceCoverage(path) {
  if (path.startsWith("/services/air-conditioning/") || path.startsWith("/services/air-conditioning-repair/")) return { areas: acAreas, brands: acBrands };
  if (path === "/services/home-appliances-repair/robot-vacuum-cleaner-repair/") return { areas: applianceAreas, brands: vacuumBrands };
  if (path.startsWith("/services/home-appliances-repair/")) return { areas: applianceAreas, brands: applianceBrands };
  if (path.startsWith("/services/coffee-machine/")) return { areas: [], brands: coffeeBrands };
  if (path.startsWith("/services/kitchen-equipment-maintenance/")) return { areas: [], brands: kitchenBrands };
  return { areas: [], brands: [] };
}
