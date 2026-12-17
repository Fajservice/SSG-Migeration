"use client";

import ServiceImage from "../Common/ServiceImage";


import { memo, useState } from "react";
import {
  getCloudflareImageSrcSet,
  getCloudflareImageUrl,
} from "../../utils/cloudflareImages";
import { ScrollSlide } from "../Animations/ScrollAnimation";
import SectionHeader from "./SectionHeader";

function GalleryImage({ image }) {
  const [cloudflareFailed, setCloudflareFailed] = useState(false);
  const imageKey = image.id || (image.src && !image.src.startsWith("/") ? image.src : "");
  const cloudflareSrc = imageKey
    ? getCloudflareImageUrl(imageKey, "public")
    : "";
  const imageSrc = !cloudflareFailed && cloudflareSrc
    ? cloudflareSrc
    : (image.src || "");

  if (!imageSrc) return null;

  return (
    <ServiceImage
      src={imageSrc}
      srcSet={
        cloudflareSrc && !cloudflareFailed
          ? getCloudflareImageSrcSet(imageKey)
          : undefined
      }
      sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
      alt={image.alt || image.title || ""}
      width={image.width}
      height={image.height}
      loading="lazy"
      fetchPriority="low"
      decoding="async"
      onError={() => setCloudflareFailed(true)}
    />
  );
}

function MediaGallerySection({ content, tone = "white", showCaptions = true, variant }) {
  const items =
    content?.items && content.items.length > 0
      ? content.items
      : Array.isArray(content?.images)
      ? content.images.map((img, idx) =>
          typeof img === "string"
            ? {
                title: `AC Service ${idx + 1}`,
                src: img,
                alt: content?.title || "AC Service",
                width: 400,
                height: 300,
              }
            : img
        )
      : [];

  if (!items.length) return null;
  const isPortrait = variant === "portrait" || content?.variant === "portrait" || content?.aspectRatio === "portrait";
  const shouldShowCaptions = showCaptions && content?.showCaptions !== false;

  return (
    <section className={`service-landing__section is-${tone}`} id={content.id}>
      <div className="service-landing__container">
        <SectionHeader content={content} light={tone === "dark"} />
        <div className={`service-landing__media-gallery${isPortrait ? " is-portrait" : ""}`}>
          {items.map((item, index) => (
            <ScrollSlide
              direction="up"
              delay={(index % 3) * 0.06}
              key={item.title || index}
            >
              <figure className="service-landing__media-gallery-item">
                <GalleryImage image={item} />
                {shouldShowCaptions && (item.eyebrow || content.itemEyebrow || item.title) && (
                  <figcaption>
                    <span>{item.eyebrow || content.itemEyebrow}</span>
                    <strong>{item.title}</strong>
                  </figcaption>
                )}
              </figure>
            </ScrollSlide>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(MediaGallerySection);
