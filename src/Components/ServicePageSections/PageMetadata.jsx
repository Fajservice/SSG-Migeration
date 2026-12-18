"use client";

import { memo } from "react";
import { preload } from "react-dom";

// Metadata API and server route components own SEO and JSON-LD.
// Retain image hints here for the existing service screen API.
function PageMetadata({ preloadImage }) {
  if (preloadImage) {
    const src = typeof preloadImage === "string" ? preloadImage : preloadImage.src;
    if (src) preload(src, { as: "image", fetchPriority: "high" });
  }
  return null;
}

export default memo(PageMetadata);
