"use client";
import { toTitleCase } from "../../utils/titleCase";


import React, { memo } from "react";
import { getImageProps } from "next/image";
import { getCloudflareImageUrl } from "../../utils/cloudflareImages";
import "./ServicesGrid.css";

function ServicesHeroBanner({
  title = "SERVICES",
  bgImage = "services/hero-services",
  mobileBgImage = "services/hero-services-mobile",
}) {
  const desktopUrl = getCloudflareImageUrl(bgImage, "large") || bgImage;
  const mobileUrl = mobileBgImage
    ? getCloudflareImageUrl(mobileBgImage, "large") || mobileBgImage
    : desktopUrl;
  const { props: desktopImage } = getImageProps({
    src: desktopUrl,
    alt: title || "Services Hero",
    width: 1600,
    height: 500,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  });
  const { props: mobileImage } = getImageProps({
    src: mobileUrl,
    alt: title || "Services Hero",
    width: 800,
    height: 1000,
    sizes: "100vw",
  });

  return (
    <section className="services-hero-banner" aria-label="Services Header">
      <picture className="services-hero-banner__picture">
        {mobileUrl && mobileUrl !== desktopUrl && (
          <source media="(max-width: 768px)" srcSet={mobileImage.srcSet} sizes={mobileImage.sizes} width={800} height={1000} />
        )}
        <img
          {...desktopImage}
          className="services-hero-banner__image"
        />
      </picture>
      <div className="services-hero-banner__overlay">
        <div className="services-hero-banner__band">
          <h1 className="services-hero-banner__title">{toTitleCase(title)}</h1>
        </div>
      </div>
    </section>
  );
}

export default memo(ServicesHeroBanner);
