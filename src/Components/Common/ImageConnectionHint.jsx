"use client";

import { usePathname } from "next/navigation";

export default function ImageConnectionHint() {
  const path = usePathname();
  // Initial homepage and AC images use the same-origin Next optimizer.
  // Homepage video posters connect to Cloudflare only as their sections approach.
  if (path === "/" || path?.replace(/\/$/, "") === "/services/air-conditioning-repair/ac-service") return null;
  return <link rel="preconnect" href="https://imagedelivery.net" crossOrigin="anonymous" />;
}
