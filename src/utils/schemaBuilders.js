import { formatSchemaText } from "./schemaText";

export const SITE_ORIGIN = "https://www.fajservices.ae";
export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

/**
 * Normalizes a relative path or absolute URL into a canonical trailing-slash URL.
 */
export function toAbsoluteUrl(pathOrUrl = "/") {
  const raw = String(pathOrUrl || "/").trim();
  const withOrigin = /^https?:\/\//i.test(raw)
    ? raw
    : `${SITE_ORIGIN}${raw.startsWith("/") ? raw : `/${raw}`}`;
  const url = new URL(withOrigin);
  url.hash = "";
  url.search = "";
  if (!url.pathname.endsWith("/")) url.pathname += "/";
  return url.href;
}

/**
 * Extracts a numeric price from strings like "AED 215" or "Starting from AED 1,200".
 */
export function extractNumericPrice(priceText) {
  const match = String(priceText || "").replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : null;
}

/**
 * Extracts warranty days from badge/title/description text (e.g. "50-Day Warranty" -> 50).
 */
export function extractWarrantyDays(text) {
  const match = String(text || "").match(/(\d+)\s*[- ]?days?\s+warranty/i);
  return match ? Number(match[1]) : null;
}

/**
 * Builds a BreadcrumbList node linked to the page URL.
 */
export function buildBreadcrumbNode(breadcrumbs = [], pageUrl) {
  const normalizedPageUrl = toAbsoluteUrl(pageUrl);
  const safeCrumbs =
    Array.isArray(breadcrumbs) && breadcrumbs.length > 0
      ? breadcrumbs
      : [{ name: "Home", url: `${SITE_ORIGIN}/` }];

  return {
    "@type": "BreadcrumbList",
    "@id": `${normalizedPageUrl}#breadcrumb`,
    name: safeCrumbs.at(-1)?.name ? `${formatSchemaText(safeCrumbs.at(-1).name)} Breadcrumb` : "Breadcrumb",
    itemListElement: safeCrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: toAbsoluteUrl(crumb.url || crumb.item || "/"),
    })),
  };
}

/**
 * Builds a FAQPage node from visible FAQ items.
 */
export function buildFaqNode(faqItems = [], pageUrl, { standalone = false, seo, inLanguage } = {}) {
  const validFaqs = (Array.isArray(faqItems) ? faqItems : []).filter(
    (item) =>
      (item?.question || item?.title || item?.name) &&
      (item?.answer || item?.desc || item?.description || item?.text || item?.acceptedAnswer?.text)
  );
  if (!validFaqs.length) return null;

  const normalizedPageUrl = toAbsoluteUrl(pageUrl);
  const base = {
    "@type": "FAQPage",
    "@id": standalone ? `${normalizedPageUrl}#webpage` : `${normalizedPageUrl}#faq`,
    mainEntity: validFaqs.map((item) => {
      const rawAnswer =
        item.answer || item.desc || item.description || item.text || item.acceptedAnswer?.text;
      const answerText = formatSchemaText(rawAnswer);
      return {
        "@type": "Question",
        name: formatSchemaText(item.question || item.title || item.name),
        acceptedAnswer: {
          "@type": "Answer",
          text: answerText.trim(),
        },
      };
    }),
  };

  if (standalone) {
    return {
      ...base,
      url: normalizedPageUrl,
      name: seo?.title || "FAQs | FAJ Technical Services L.L.C",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": `${normalizedPageUrl}#breadcrumb` },
      inLanguage: seo?.language || "en",
    };
  }

  return {
    ...base,
    ...(inLanguage ? { inLanguage } : {}),
    isPartOf: { "@id": `${normalizedPageUrl}#webpage` },
  };
}

/**
 * Builds a VideoObject node when a page embeds a video.
 */
export function buildVideoNode(video, pageUrl) {
  // Do not invent the upload date required by Google for video rich results.
  if ((!video?.embedUrl && !video?.url) || !video?.uploadDate || !video?.thumbnailUrl || !formatSchemaText(video.name || video.title) || !formatSchemaText(video.description)) return null;
  const normalizedPageUrl = toAbsoluteUrl(pageUrl);
  return {
    "@type": "VideoObject",
    "@id": `${normalizedPageUrl}#video`,
    name: formatSchemaText(video.name || video.title),
    description: formatSchemaText(video.description),
    thumbnailUrl: video.thumbnailUrl || "",
    uploadDate: video.uploadDate || "",
    embedUrl: video.embedUrl || video.url,
    isPartOf: { "@id": `${normalizedPageUrl}#webpage` },
  };
}

function buildOffersFromPricing(pricingItems = []) {
  return (Array.isArray(pricingItems) ? pricingItems : [])
    .map((item) => {
      const minPrice = extractNumericPrice(item?.price);
      if (minPrice === null) return null;
      const warrantyDays =
        item?.warrantyDays ||
        (/warranty/i.test(`${item?.badge || ""} ${item?.title || ""} ${item?.description || ""}`)
          ? extractWarrantyDays(`${item?.badge || ""} ${item?.title || ""} ${item?.description || ""}`)
          : null);
      const offer = {
        "@type": "Offer",
        name: item.title || "Service",
        priceCurrency: "AED",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice,
          priceCurrency: "AED",
        },
      };
      if (warrantyDays) {
        offer.warranty = {
          "@type": "WarrantyPromise",
          durationOfWarranty: {
            "@type": "QuantitativeValue",
            value: Number(warrantyDays),
            unitCode: "DAY",
          },
        };
      }
      return offer;
    })
    .filter(Boolean);
}

/**
 * Services Hub (/services/)
 */
export function buildServicesHubSchema({ seo, services = [] }) {
  const pageUrl = toAbsoluteUrl(seo?.url || "/services/");
  const breadcrumbs =
    Array.isArray(seo?.breadcrumbs) && seo.breadcrumbs.length > 0
      ? seo.breadcrumbs
      : [
          { name: "Home", url: `${SITE_ORIGIN}/` },
          { name: "Services", url: pageUrl },
        ];

  const validServices = (Array.isArray(services) ? services : []).filter(
    (item) => item?.title && item?.btnLink
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo?.title || "Services | FAJ Technical Services L.L.C",
        description: seo?.description || "",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: { "@id": `${pageUrl}#catalog` },
        inLanguage: seo?.language || "en",
      },
      buildBreadcrumbNode(breadcrumbs, pageUrl),
      {
        "@type": "OfferCatalog",
        "@id": `${pageUrl}#catalog`,
        name: "FAJ repair and maintenance services in Dubai",
        itemListElement: validServices.map((item) => {
          const itemUrl = toAbsoluteUrl(item.btnLink);
          return {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": `${itemUrl}#service`,
              name: item.title,
              url: itemUrl,
              provider: { "@id": ORG_ID },
            },
          };
        }),
      },
    ],
  };
}

/**
 * Service Line Hub (8 pages)
 */
export function buildServiceLineHubSchema({ seo, service = {}, subServices = [], faqs = [] }) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || service.name || "",
      description: seo?.description || service.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
      inLanguage: seo?.language || "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: service.name || seo?.title || "",
      serviceType: service.serviceType || service.name || "",
      ...(service.category ? { category: service.category } : {}),
      description: service.description || seo?.description || "",
      url: pageUrl,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "City", name: "Dubai", sameAs: "https://en.wikipedia.org/wiki/Dubai" },
      providerMobility: "dynamic",
      ...(subServices.length
        ? {
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: service.catalogName || service.name || "Services",
              itemListElement: subServices.map((sub) => {
                const subUrl = toAbsoluteUrl(sub.url || sub.btnLink);
                return {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    "@id": `${subUrl}#service`,
                    name: sub.name || sub.title,
                    url: subUrl,
                  },
                };
              }),
            },
          }
        : {}),
    },
  ];

  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Sub-Service Page (27+ pages)
 */
export function buildSubServiceSchema({
  seo,
  service = {},
  parentServiceUrl,
  catalogItems = [],
  pricingItems = [],
  faqs = [],
  video,
  areas = [],
  brands = [],
  inLanguage = seo?.language || "en",
}) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  const offers = buildOffersFromPricing(pricingItems);

  const serviceNode = {
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: service.name || seo?.title || "",
    serviceType: service.serviceType || service.name || "",
    ...(parentServiceUrl
      ? {
          category: { "@id": `${toAbsoluteUrl(parentServiceUrl)}#service` },
          isRelatedTo: { "@id": `${toAbsoluteUrl(parentServiceUrl)}#service` },
        }
      : service.category
        ? { category: service.category }
        : {}),
    description: service.description || seo?.description || "",
    url: pageUrl,
    provider: { "@id": ORG_ID },
    areaServed: Array.isArray(areas) && areas.length > 0
      ? areas.map(area => ({
          "@type": "Place",
          name: area.name,
          ...(area.url ? { "@id": `${toAbsoluteUrl(area.url)}#place`, url: toAbsoluteUrl(area.url) } : {}),
          containedInPlace: { "@type": "City", name: "Dubai", sameAs: "https://en.wikipedia.org/wiki/Dubai" },
        }))
      : { "@type": "City", name: "Dubai", sameAs: "https://en.wikipedia.org/wiki/Dubai" },
    ...(Array.isArray(brands) && brands.length > 0 ? {
      brand: brands.map(brand => ({
        "@type": "Brand",
        name: typeof brand === "string" ? brand : brand.name,
        ...(brand?.url ? { "@id": `${toAbsoluteUrl(brand.url)}#brand`, url: toAbsoluteUrl(brand.url) } : {}),
      })),
    } : {}),
    providerMobility: "dynamic",
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE_ORIGIN}/contact-us/`,
      servicePhone: { "@type": "ContactPoint", telephone: "+971 4 330 0002", contactType: "bookings" },
    },
    ...(catalogItems.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: service.catalogName || service.name || "Services",
            itemListElement: catalogItems.map((item) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: typeof item === "string" ? item : item.name || item.title,
                ...(item?.url
                  ? { "@id": `${toAbsoluteUrl(item.url)}#service`, url: toAbsoluteUrl(item.url) }
                  : {}),
              },
            })),
          },
        }
      : {}),
    ...(offers.length ? { offers } : {}),
  };

  const graph = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || "",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
      inLanguage,
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    serviceNode,
  ];

  const faqNode = buildFaqNode(faqs, pageUrl, { inLanguage });
  if (faqNode) graph.push(faqNode);

  const videoNode = buildVideoNode(video, pageUrl);
  if (videoNode) graph.push(videoNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Coverage-Area Hub (2 pages)
 */
export function buildCoverageAreaHubSchema({ seo, areas = [], faqs = [] }) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  const validAreas = (Array.isArray(areas) ? areas : []).filter((a) => a?.name && a?.url);

  const graph = [
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || "",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#areas` },
      inLanguage: seo?.language || "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#areas`,
      name: seo?.listName || "Dubai areas covered by FAJ",
      numberOfItems: validAreas.length,
      itemListElement: validAreas.map((area, index) => {
        const areaUrl = toAbsoluteUrl(area.url);
        return {
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            "@id": `${areaUrl}#service`,
            name: area.serviceName || area.name,
            url: areaUrl,
            provider: { "@id": ORG_ID },
          },
        };
      }),
    },
  ];

  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Area / Location Page (206+ pages)
 */
export function buildAreaPageSchema({
  seo,
  area = {},
  service = {},
  parentServiceUrl,
  catalogItems = [],
  pricingItems = [],
  faqs = [],
}) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  const offers = buildOffersFromPricing(pricingItems);

  const graph = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || "",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
      inLanguage: seo?.language || "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: service.name || seo?.title || "",
      serviceType: service.serviceType || "",
      description: service.description || seo?.description || "",
      url: pageUrl,
      provider: { "@id": ORG_ID },
      ...(parentServiceUrl
        ? { isRelatedTo: { "@id": `${toAbsoluteUrl(parentServiceUrl)}#service` } }
        : {}),
      areaServed: {
        "@type": "Place",
        name: area.name || "Dubai",
        ...(area.wikipediaUrl ? { sameAs: area.wikipediaUrl } : {}),
        containedInPlace: {
          "@type": "City",
          name: area.city || "Dubai",
          sameAs: "https://en.wikipedia.org/wiki/Dubai",
        },
      },
      providerMobility: "dynamic",
      ...(catalogItems.length
        ? {
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: service.catalogName || `Services in ${area.name || "Dubai"}`,
              itemListElement: catalogItems.map((name) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name },
              })),
            },
          }
        : {}),
      ...(offers.length ? { offers } : {}),
    },
  ];

  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Brand Hub (3 pages)
 */
export function buildBrandHubSchema({ seo, brands = [], faqs = [] }) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  const validBrands = (Array.isArray(brands) ? brands : []).filter((b) => b?.name && b?.url);

  const graph = [
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || "",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#brands` },
      inLanguage: seo?.language || "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#brands`,
      name: seo?.listName || "Brands serviced by FAJ in Dubai",
      numberOfItems: validBrands.length,
      itemListElement: validBrands.map((brand, index) => {
        const brandPageUrl = toAbsoluteUrl(brand.url);
        return {
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            "@id": `${brandPageUrl}#service`,
            name: brand.name,
            url: brandPageUrl,
            provider: { "@id": ORG_ID },
          },
        };
      }),
    },
  ];

  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Brand Page (79+ pages)
 */
export function buildBrandPageSchema({
  seo,
  brand = {},
  service = {},
  parentServiceUrl,
  catalogItems = [],
  pricingItems = [],
  faqs = [],
}) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  const brandId = `${pageUrl}#brand`;
  const offers = buildOffersFromPricing(pricingItems);

  const graph = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || "",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
      about: { "@id": brandId },
      inLanguage: seo?.language || "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    {
      "@type": "Brand",
      "@id": brandId,
      name: brand.name || "",
      ...(brand.officialUrl ? { url: brand.officialUrl } : {}),
      ...(brand.wikipediaUrl ? { sameAs: brand.wikipediaUrl } : {}),
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: service.name || `${brand.name} Repair and Maintenance in Dubai`,
      serviceType: service.serviceType || "",
      description: service.description || seo?.description || "",
      ...(service.disambiguatingDescription
        ? { disambiguatingDescription: service.disambiguatingDescription } : {}),
      url: pageUrl,
      brand: { "@id": brandId },
      provider: { "@id": ORG_ID },
      ...(parentServiceUrl
        ? { isRelatedTo: { "@id": `${toAbsoluteUrl(parentServiceUrl)}#service` } }
        : {}),
      areaServed: { "@type": "City", name: "Dubai", sameAs: "https://en.wikipedia.org/wiki/Dubai" },
      providerMobility: "dynamic",
      ...(catalogItems.length
        ? {
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: service.catalogName || `${brand.name} services in Dubai`,
              itemListElement: catalogItems.map((name) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name },
              })),
            },
          }
        : {}),
      ...(offers.length ? { offers } : {}),
    },
  ];

  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Standalone FAQ Page (/faqs/)
 */
export function buildStandaloneFaqPageSchema({ seo, faqs = [] }) {
  const pageUrl = toAbsoluteUrl(seo?.url || "/faqs/");
  const faqNode = buildFaqNode(faqs, pageUrl, { standalone: true, seo });
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...(faqNode ? [faqNode] : []),
      buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    ],
  };
}

/**
 * Contact Page (/contact-us/)
 */
export function buildContactPageSchema({ seo, faqs = [] }) {
  const pageUrl = toAbsoluteUrl(seo?.url || "/contact-us/");
  const graph = [
    {
      "@type": "ContactPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || "",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      inLanguage: seo?.language || "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
  ];

  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * About Page (/about-us/)
 */
export function buildAboutPageSchema({ seo }) {
  const pageUrl = toAbsoluteUrl(seo?.url || "/about-us/");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo?.title || "",
        description: seo?.description || "",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": ORG_ID },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        inLanguage: seo?.language || "en",
      },
      buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    ],
  };
}

/**
 * Blog Post (36 pages)
 */
export function buildBlogPostSchema({ seo, post = {}, faqs = [], video }) {
  const pageUrl = toAbsoluteUrl(seo?.url || post.url);
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: post.title || seo?.title || "",
      description: post.description || seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#article` },
      ...(post.datePublished ? { datePublished: post.datePublished } : {}),
      ...(post.dateModified ? { dateModified: post.dateModified } : {}),
      inLanguage: seo?.language || "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    {
      "@type": "BlogPosting",
      "@id": `${pageUrl}#article`,
      headline: post.title || seo?.title || "",
      description: post.description || seo?.description || "",
      url: pageUrl,
      mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
      ...(post.image || seo?.image ? { image: post.image || seo.image } : {}),
      ...(post.datePublished ? { datePublished: post.datePublished } : {}),
      ...(post.dateModified
        ? { dateModified: post.dateModified }
        : {}),
      author: post.authorName ? { "@type": "Person", name: post.authorName } : { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      inLanguage: seo?.language || "en",
    },
  ];

  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  const videoNode = buildVideoNode(video, pageUrl);
  if (videoNode) graph.push(videoNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Simple Page (Testimonials, Blog List, etc.)
 */
export function buildSimplePageSchema({ seo, pageType = "WebPage" }) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": pageType,
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo?.title || "",
        description: seo?.description || "",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        inLanguage: seo?.language || "en",
      },
      buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    ],
  };
}
