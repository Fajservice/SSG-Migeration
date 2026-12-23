"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CLOUDFLARE_IMAGE_DELIVERY_URL } from "../../utils/cloudflareImages";

// These opaque Cloudflare IDs return SVG, which must bypass the raster optimizer.
const cloudflareSvgIds = new Set([
  "icon/whatsapp-now", "washingmachinerepair", "gasrangerepaircat",
  "hobrepaircat", "ovenrepaircat", "fridgecat", "dishwasherrepaircat",
  "bbqrepairrcat", "cigarhumidorcat", "integratedappliancesrepair",
  "smallappliancesrepair", "freestandingappliancesrepair", "amccontractcat",
  "vacuumcleanercat", "d3f0da32-12dc-4f35-d69e-2c3e627f4100",
]);

// Keep shared components unchanged outside the service catalog and homepage. SVGs and
// video embeds retain their original delivery paths.
export default function ServiceImage({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt = "",
  loading,
  fetchPriority,
  preload = false,
  quality,
  onError,
  ...props
}) {
  const pathname = usePathname();
  const [failedOptimization, setFailedOptimization] = useState(null);
  const isServicePage = pathname === "/services" || pathname?.startsWith("/services/");
  const shouldOptimize = isServicePage || pathname === "/";
  const cloudflareId = typeof src === "string" && src.startsWith(`${CLOUDFLARE_IMAGE_DELIVERY_URL}/`)
    ? src.slice(CLOUDFLARE_IMAGE_DELIVERY_URL.length + 1).replace(/\/(public|mobile|tablet|full|large)$/, "")
    : null;
  const isSupportedSource = typeof src === "string" && (
    (src.startsWith("/") && !src.startsWith("//")) ||
    src.startsWith(`${CLOUDFLARE_IMAGE_DELIVERY_URL}/`) ||
    /^https:\/\/i\.ytimg\.com\/vi(?:_webp)?\/[A-Za-z0-9_-]+\/hqdefault\.(?:webp|jpg)$/.test(src)
  );

  if (!shouldOptimize || !isSupportedSource || cloudflareSvgIds.has(cloudflareId) || /\.svg(?:[?#]|$)/i.test(src)) {
    return (
      <img {...props} src={src} srcSet={srcSet} sizes={sizes} alt={alt}
        width={width || (isServicePage && isSupportedSource ? 1200 : undefined)}
        height={height || (isServicePage && isSupportedSource ? 900 : undefined)} loading={loading}
        fetchPriority={fetchPriority} onError={onError} />
    );
  }

  const imageWidth = Number(width) > 0 ? Number(width) : 1200;
  const imageHeight = Number(height) > 0 ? Number(height) : 900;
  // Homepage "public" variants can be only 410px wide. Optimize the same
  // Cloudflare artwork from its full-resolution variant instead of upscaling it.
  const imageSource = pathname === "/" && cloudflareId
    ? `${CLOUDFLARE_IMAGE_DELIVERY_URL}/${cloudflareId}/full`
    : src;
  const shouldPreload = preload && !fetchPriority;
  const unoptimized = failedOptimization === imageSource;

  return (
    <Image
      {...props}
      src={imageSource}
      alt={alt}
      width={imageWidth}
      height={imageHeight}
      quality={quality ?? (pathname === "/" ? 60 : 75)}
      sizes={sizes || (imageWidth <= 256 ? `${imageWidth}px` : "(max-width: 767px) calc(100vw - 32px), (max-width: 1199px) 50vw, 600px")}
      preload={shouldPreload}
      fetchPriority={fetchPriority}
      loading={shouldPreload ? undefined : (loading || (fetchPriority === "high" ? "eager" : "lazy"))}
      unoptimized={unoptimized}
      onError={(event) => {
        // If the optimizer cannot fetch an image, try its original public URL
        // before allowing the component's existing local fallback to run.
        if (!unoptimized) {
          setFailedOptimization(imageSource);
        } else {
          onError?.(event);
        }
      }}
    />
  );
}
