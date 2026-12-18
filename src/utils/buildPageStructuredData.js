import {
  buildAreaPageSchema,
  buildBrandPageSchema,
  buildSubServiceSchema,
  toAbsoluteUrl,
} from "./schemaBuilders";

export { formatSchemaText as formatAnswerText } from "./schemaText";
import { formatSchemaText as formatAnswerText } from "./schemaText";

export default function buildPageStructuredData({
  seo,
  faqItems = [],
  pricingItems = [],
  video,
}) {
  if (!seo) return null;

  const pageUrl = toAbsoluteUrl(seo.url || seo.canonical || "/");
  const normalizedFaqs = (Array.isArray(faqItems) ? faqItems : [])
    .map((item) => ({
      question: item?.question || item?.title || item?.name,
      answer: formatAnswerText(item?.answer || item?.desc || item?.description || item?.text),
    }))
    .filter((item) => item.question && item.answer);

  const serviceType = Array.isArray(seo.serviceType)
    ? seo.serviceType.join(", ")
    : seo.serviceType || "";

  const baseService = {
    name: seo.businessName || seo.title,
    serviceType,
    description: seo.description,
  };

  if (seo.brand) {
    return buildBrandPageSchema({
      seo: { ...seo, url: pageUrl },
      brand: typeof seo.brand === "string" ? { name: seo.brand } : seo.brand,
      service: baseService,
      parentServiceUrl: seo.parentServiceUrl,
      catalogItems: seo.catalogItems || [],
      pricingItems,
      faqs: normalizedFaqs,
    });
  }

  if (seo.area) {
    return buildAreaPageSchema({
      seo: { ...seo, url: pageUrl },
      area: typeof seo.area === "string" ? { name: seo.area } : seo.area,
      service: baseService,
      parentServiceUrl: seo.parentServiceUrl,
      catalogItems: seo.catalogItems || [],
      pricingItems,
      faqs: normalizedFaqs,
    });
  }

  return buildSubServiceSchema({
    seo: { ...seo, url: pageUrl },
    service: baseService,
    parentServiceUrl: seo.parentServiceUrl,
    catalogItems: seo.catalogItems || [],
    pricingItems,
    faqs: normalizedFaqs,
    video,
  });
}
