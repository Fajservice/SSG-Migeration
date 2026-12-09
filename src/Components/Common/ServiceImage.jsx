"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CLOUDFLARE_IMAGE_DELIVERY_URL } from "../../utils/cloudflareImages";

// Keep shared components unchanged outside the service catalog. SVGs and
// third-party embeds retain their original delivery paths.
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
  onError,
  ...props
}) {
  const pathname = usePathname();
  const [failedOptimization, setFailedOptimization] = useState(null);
  const isServicePage = pathname === "/services" || pathname?.startsWith("/services/");
  const isSupportedSource = typeof src === "string" && (
    (src.startsWith("/") && !src.startsWith("//")) ||
    src.startsWith(`${CLOUDFLARE_IMAGE_DELIVERY_URL}/`)
  );

  if (!isServicePage || !isSupportedSource || /\.svg(?:[?#]|$)/i.test(src)) {
    return (
      <img {...props} src={src} srcSet={srcSet} sizes={sizes} alt={alt}
        width={width} height={height} loading={loading}
        fetchPriority={fetchPriority} onError={onError} />
    );
  }

  const imageWidth = Number(width) > 0 ? Number(width) : 1200;
  const imageHeight = Number(height) > 0 ? Number(height) : 900;
  const shouldPreload = preload || fetchPriority === "high";
  const unoptimized = failedOptimization === src;

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      width={imageWidth}
      height={imageHeight}
      sizes={sizes || (imageWidth <= 256 ? `${imageWidth}px` : "(max-width: 767px) calc(100vw - 32px), (max-width: 1199px) 50vw, 600px")}
      preload={shouldPreload}
      loading={shouldPreload ? undefined : (loading || "lazy")}
      unoptimized={unoptimized}
      onError={(event) => {
        // If the optimizer cannot fetch an image, try its original public URL
        // before allowing the component's existing local fallback to run.
        if (!unoptimized) {
          setFailedOptimization(src);
        } else {
          onError?.(event);
        }
      }}
    />
  );
}
