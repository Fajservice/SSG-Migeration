"use client";

import { usePathname } from "next/navigation";

export default function ImageConnectionHint() {
  const path = usePathname();
  // AC images use the same-origin Next optimizer, not a browser Cloudflare request.
  if (path?.replace(/\/$/, "") === "/services/air-conditioning-repair/ac-service") return null;
  return <link rel="preconnect" href="https://imagedelivery.net" crossOrigin="anonymous" />;
}
