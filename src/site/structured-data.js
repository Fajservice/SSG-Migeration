import { cache } from "react";
import { metadataLoaders } from "./metadata-loaders";
import legacyMetadata from "./legacy-metadata.json";
import paths from "./service-paths.json";
import homeSchema from "./home-schema.json";
import schemaDetails from "./schema-details.json";
import videoPaths from "./schema-video-paths.json";
import { schemaDate } from "../utils/schemaDates";
import { subServiceCoverage } from "./sub-service-coverage";
import servicesPageData from "../data/servicesPageData";
import { SERVICE_LINES, SERVICE_LINE_BY_PATH } from "../data/serviceHierarchy";
import contactFaqData from "../data/contactFaqData";
import { formatSchemaText } from "../utils/schemaText";
import {
  SITE_ORIGIN, buildAboutPageSchema, buildAreaPageSchema, buildBlogPostSchema,
  buildBrandHubSchema, buildBrandPageSchema, buildContactPageSchema,
  buildCoverageAreaHubSchema, buildServiceLineHubSchema, buildServicesHubSchema,
  buildSimplePageSchema, buildStandaloneFaqPageSchema, buildSubServiceSchema, buildVideoNode,
} from "../utils/schemaBuilders";
import acFaqs from "../../public/data/AcData/AcFaqs/AcRepairFaqs.json";
import washingFaqs from "../../public/data/HomeAppData/FAQs/WashingmachineRepairServiceFaqs.json";
import refrigeratorFaqs from "../../public/data/HomeAppData/FAQs/HomeappRefrigeratorServicefaqs.json";
import dishwasherFaqs from "../../public/data/HomeAppData/FAQs/DishwasherRepairFaqs.json";
import vacuumFaqs from "../../public/data/HomeAppData/FAQs/VacuumCleanerHomeappFaqs.json";
import coffeeFaqs from "../../public/data/coffeemachinesserviceFaqs.json";
import plumbingFaqs from "../../public/data/PlumbingServiceFAQs.json";
import electricalFaqs from "../../public/data/ElectricalServiceFAQs.json";
import mepFaqs from "../../public/data/MepServiceFAQs.json";
import commercialWasherFaqs from "../../public/data/CommercialLaundryEquipData/FAQs/CommercialWashingMachineRepairFaqs.json";
import arabicAcFaqs from "../../public/data/AcData/AcFaqs/AcServiceInDubaiArabicDetailFaqs.json";
import projects from "../../public/data/project2.json";

const legacyFaqs = {
  "/services/plumbing-services-in-dubai/": plumbingFaqs,
  "/services/electrical-services-in-dubai/": electricalFaqs,
  "/services/mep-services-in-dubai/": mepFaqs,
  "/services/commercial-washing-machine-repair/": commercialWasherFaqs,
  "/services/air-conditioning-repair/تصليح-مكيفات-الهواء-خدمة-وصيانة-دبي/": arabicAcFaqs,
};

function pageVideo(data, path) {
  const video = data[videoPaths[path]];
  if (!video) return null;
  let videoId = video.videoId;
  if (!videoId && video.videoUrl) {
    try {
      const url = new URL(video.videoUrl);
      videoId = url.searchParams.get("v") || url.pathname.split("/").filter(Boolean).at(-1);
    } catch { return null; }
  }
  if (!/^[\w-]{11}$/.test(videoId || "")) return null;
  const verified = schemaDetails.videos[videoId] || {};
  return buildVideoNode({
    name: verified.name || video.title || video.frameTitle,
    description: verified.description || video.description || video.paragraphs || video.lead,
    uploadDate: schemaDate(verified.uploadDate || video.uploadDate),
    thumbnailUrl: verified.thumbnailUrl || video.thumbnailUrl,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
  }, SITE_ORIGIN + path);
}

const abbreviations = new Set(["ac", "amc", "pcb", "mep", "jlt", "jbr", "jvc", "jvt", "dip", "difc", "lg", "aeg", "skm"]);
function label(slug) {
  return slug.split("-").map(word => abbreviations.has(word) ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

export const getSchemaPageData = cache(async path => {
  const module = metadataLoaders[path] ? await metadataLoaders[path]() : null;
  return module?.default || {};
});

function breadcrumbs(path, seo) {
  if (seo.breadcrumbs?.length) {
    const seen = new Set();
    // Older Near Me data repeats the current URL as both Dubai and the leaf.
    return seo.breadcrumbs.filter((crumb, index, all) => {
      const url = crumb.url || crumb.item;
      if (all.slice(index + 1).some(next => (next.url || next.item) === url) || seen.has(url)) return false;
      seen.add(url);
      return true;
    }).map(crumb => {
      const url = crumb.url || crumb.item;
      return url === `${SITE_ORIGIN}/services/air-conditioning/` && crumb.name === "Air Conditioning Repair"
        ? { ...crumb, name: "Air Conditioning" }
        : crumb;
    });
  }
  const segments = path.split("/").filter(Boolean);
  const result = [{ name: "Home", url: `${SITE_ORIGIN}/` }];
  segments.forEach((segment, index) => {
    const originalParent = `/${segments.slice(0, index + 1).join("/")}/`;
    const parent = originalParent === "/services/air-conditioning-repair/" ? "/services/air-conditioning/" : originalParent;
    if (parent === path || paths.includes(parent) || parent === "/services/") {
      result.push({ name: index === segments.length - 1 ? seo.title : label(segment === "air-conditioning-repair" ? "air-conditioning" : segment), url: SITE_ORIGIN + parent });
    }
  });
  return result;
}

function linkedItems(section) {
  const items = Array.isArray(section) ? section : section?.items || section?.cards || [];
  return items.map(item => ({ name: item.name || item.title, url: item.href || item.url || item.btnLink || item.link }))
    .filter(item => item.name && typeof item.url === "string" && !/^(#|tel:|javascript:)/.test(item.url));
}

const DEFAULT_PAGE_PUBLISHED = "2026-12-18T08:00:00+04:00";
const DEFAULT_PAGE_MODIFIED = "2026-12-18T12:00:00+04:00";

function withDubaiTime(value, time) {
  if (!value) return undefined;
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T${time}` : value;
}

function attachPageDates(schema, source = {}) {
  if (!schema?.["@graph"]) return schema;
  const datePublished = withDubaiTime(schemaDate(source.datePublished), "08:00:00+04:00") || DEFAULT_PAGE_PUBLISHED;
  const dateModified = withDubaiTime(schemaDate(source.dateModified), "12:00:00+04:00") || DEFAULT_PAGE_MODIFIED;
  const pageNode = schema["@graph"].find(node => typeof node["@id"] === "string" && node["@id"].endsWith("#webpage"));
  if (pageNode) {
    if (!pageNode.datePublished) pageNode.datePublished = datePublished;
    if (!pageNode.dateModified) pageNode.dateModified = dateModified;
  }
  return schema;
}

export async function getPageStructuredData(path) {
  if (path === "/") return homeSchema;
  const data = await getSchemaPageData(path);
  const legacy = legacyMetadata[path] || {};
  const source = data.seo || data.seoData || legacy;
  const seo = {
    ...source,
    title: source.title || data.hero?.title || label(path.split("/").filter(Boolean).at(-1)),
    description: source.description || "",
    url: SITE_ORIGIN + path,
  };
  seo.breadcrumbs = breadcrumbs(path, seo);
  if (/[\u0600-\u06ff]/.test(path)) seo.language = "ar";
  if (path === "/project/") seo.description = [...new Set(projects.map(item => formatSchemaText([item.title, item.desc])).filter(Boolean))].join(" ");
  const sourceFaqs = legacyFaqs[path] || data.faqs?.items || data.faqs?.faqs || data.faqsData?.items || data.faqsData?.faqs || [];
  // Keep visible content unchanged, but do not advertise unrelated pool FAQs
  // as appliance/AC answers. Replacements can be added after editorial review.
  const faqs = path.startsWith("/dubai/")
    ? sourceFaqs.filter(item => !/\b(?:pool|pools|swimming)\b/i.test(formatSchemaText(item.answer || item.desc)))
    : sourceFaqs;
  if (path === "/services/") return attachPageDates(buildServicesHubSchema({ seo: servicesPageData.seo, services: SERVICE_LINES.map(line => ({ title: line.name, btnLink: line.path })) }), source);
  if (path === "/about-us/") return attachPageDates(buildAboutPageSchema({ seo }), source);
  if (path === "/contact-us/") return attachPageDates(buildContactPageSchema({ seo, faqs: contactFaqData.questions }), source);
  if (path === "/faqs/") return attachPageDates(buildStandaloneFaqPageSchema({ seo, faqs: [...acFaqs, ...washingFaqs, ...refrigeratorFaqs, ...dishwasherFaqs, ...vacuumFaqs, ...coffeeFaqs] }), source);
  if (!path.startsWith("/services/") && !path.startsWith("/dubai/")) {
    return attachPageDates(buildSimplePageSchema({ seo, pageType: path === "/blogs/" ? "CollectionPage" : "WebPage" }), source);
  }

  const segments = path.split("/").filter(Boolean);
  const parentPath = path.startsWith("/services/") && segments.length > 2 ? `/${segments.slice(0, 2).join("/")}/` : null;
  const parentServiceUrl = parentPath ? SITE_ORIGIN + (parentPath === "/services/air-conditioning-repair/" ? "/services/air-conditioning/" : parentPath) : undefined;
  const service = {
    name: source.businessName || data.hero?.title || seo.title,
    description: seo.description,
    serviceType: source.serviceType || data.hero?.title || seo.title,
  };
  const pricingItems = data.pricing?.items || data.pricingData?.items || [];
  const shared = { seo, service, parentServiceUrl, pricingItems, faqs };
  const lineConfig = SERVICE_LINE_BY_PATH[path];
  let hasSubServiceAreas = false;
  let schema;
  if (path.endsWith("/coverage-area/")) {
    const areas = linkedItems(data.serviceAreas || data.serviceAreasData || data.coverageDirectory || data.coverage);
    schema = buildCoverageAreaHubSchema({ seo, areas: areas.length ? areas : paths.filter(p => p.startsWith(path) && p !== path).map(p => ({ name: label(p.split("/").filter(Boolean).at(-1)), url: SITE_ORIGIN + p })), faqs });
  } else if (path.includes("/coverage-area/")) {
    schema = buildAreaPageSchema({ ...shared, area: source.area || { name: label(segments.at(-1)), city: "Dubai" } });
  } else if (path.endsWith("/brands/")) {
    schema = buildBrandHubSchema({ seo, brands: linkedItems(data.brandsDirectory || data.brands), faqs });
  } else if (path.includes("/brands/")) {
    // Long legacy brand slugs include the service; keep that out of Brand.name.
    const slug = segments.at(-1).replace(/-(?:coffee-machine|washing-machine|home-appliance|repair|service).*$/, "");
    schema = buildBrandPageSchema({ ...shared, brand: source.brand || { name: label(slug) } });
  } else if (lineConfig || (path.startsWith("/services/") && segments.length === 2 && paths.some(p => p.startsWith(path) && p !== path))) {
    const subServices = lineConfig
      ? lineConfig.subServices.map(sub => ({ name: sub.name, url: SITE_ORIGIN + sub.path }))
      : [...linkedItems(data.primaryServices), ...linkedItems(data.services), ...linkedItems(data.specializedCategories)];
    const lineService = lineConfig ? { ...service, name: lineConfig.name, serviceType: lineConfig.serviceType } : service;
    schema = buildServiceLineHubSchema({ seo, service: lineService, subServices, faqs });
  } else {
    const coverage = subServiceCoverage(path);
    hasSubServiceAreas = coverage.areas.length > 0;
    schema = buildSubServiceSchema({ ...shared, ...coverage });
  }
  const serviceNode = schema["@graph"].find(node => node["@type"] === "Service");
  if (serviceNode) {
    if (!hasSubServiceAreas && source.areaServed?.length) serviceNode.areaServed = source.areaServed.map(name => typeof name === "string" ? { "@type": "City", name } : name);
    const image = source.image || source.openGraph?.image;
    if (image && /^https?:\/\//.test(image)) {
      const url = new URL(image);
      // Some legacy metadata omits the Cloudflare account/image path.
      if (url.hostname !== "imagedelivery.net" || url.pathname.split("/").filter(Boolean).length >= 3) serviceNode.image = url.href;
    }
  }
  const videoNode = pageVideo(data, path);
  if (videoNode) {
    schema["@graph"].push(videoNode);
    const pageNode = schema["@graph"].find(node => node["@id"] === `${new URL(seo.url).href}#webpage`);
    if (pageNode) pageNode.video = { "@id": videoNode["@id"] };
  }
  return attachPageDates(schema, source);
}

export function getBlogStructuredData(post, image) {
  const url = `${SITE_ORIGIN}/blog/${post.slug}/`;
  const faqs = [];
  for (let i = 1; i <= 15; i += 1) {
    if (post[`sec_faq_h3_${i}`] && post[`sec_faq_h3_p_${i}`]) faqs.push({ question: post[`sec_faq_h3_${i}`], answer: formatSchemaText(post[`sec_faq_h3_p_${i}`]) });
  }
  // The current blog data has dates like "2 Mar". Do not invent a publication year.
  const verified = schemaDetails.blogDates[post.slug] || {};
  const rawPublished = schemaDate(verified.datePublished || post.datePublished);
  const rawModified = schemaDate(verified.dateModified || post.dateModified);
  const datePublished = withDubaiTime(rawPublished, "08:00:00+04:00");
  const dateModified = withDubaiTime(rawModified || rawPublished, "12:00:00+04:00");
  return buildBlogPostSchema({
    seo: { title: post.metatitle || post.title, description: post.metadesc || post.shortdesc, url, image, breadcrumbs: [{ name: "Home", url: `${SITE_ORIGIN}/` }, { name: "Blog", url: `${SITE_ORIGIN}/blogs/` }, { name: post.title, url }] },
    post: { title: post.title, description: post.metadesc || post.shortdesc, image, url, datePublished, dateModified },
    faqs,
  });
}
