"use client";

import { memo, useMemo } from "react";
import { preload } from "react-dom";
import { serializeJsonLd } from "../../utils/serializeJsonLd";

import buildPageStructuredData from "../../utils/buildPageStructuredData";

function PageMetadata({
  seo,
  contact,
  faqItems = [],
  structuredData,
  preloadImage,
}) {
  const generatedStructuredData = useMemo(
    () =>
      buildPageStructuredData({
        seo,
        contact,
        faqItems,
      }),
    [contact, faqItems, seo]
  );

  const finalStructuredData = useMemo(() => {
    if (!structuredData) {
      return generatedStructuredData;
    }

    const customGraph = structuredData["@graph"] || [];

    const generatedGraph =
      generatedStructuredData?.["@graph"] || [];

    const generatedFaq = generatedGraph.find(
      (item) => item?.["@type"] === "FAQPage"
    );

    const customGraphWithoutFaq = customGraph.filter(
      (item) => item?.["@type"] !== "FAQPage"
    );

    return {
      "@context":
        structuredData["@context"] || "https://schema.org",
      "@graph": [
        ...customGraphWithoutFaq,
        ...(generatedFaq ? [generatedFaq] : []),
      ],
    };
  }, [generatedStructuredData, structuredData]);

  if (preloadImage) {
    const src = typeof preloadImage === "string" ? preloadImage : preloadImage.src;
    if (src) preload(src, { as: "image", fetchPriority: "high" });
  }

  return finalStructuredData ? (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(finalStructuredData) }} />
  ) : null;
}

export default memo(PageMetadata);
