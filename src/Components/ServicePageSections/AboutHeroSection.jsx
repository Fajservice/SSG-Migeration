"use client";

import ServiceImage from "../Common/ServiceImage";


import { memo, useState } from "react";

import Link from "next/link";
import {
  getCloudflareImageSrcSet,
  getCloudflareImageUrl,
} from "../../utils/cloudflareImages";
import WhatsAppIcon from "./WhatsAppIcon";
import CallNowButton from "../Buttons/CallNowButton";
import WhatsappIconButton from "../Buttons/WhatsappIconButton";
import ServiceIcon from "./ServiceIcon";
import { usePageHeadingFormatter } from "./PageHeadingContext";

function renderHighlightIcon(type) {
  switch (type) {
    case "home":
    case "residential":
    case "commercial":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 10.5 12 3l9 7.5V20a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20v-9.5Z" />
          <path d="M9 21.5v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6" />
        </svg>
      );
    case "location":
    case "pin":
    case "map":
    case "coverage":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 21s-6.5-6.5-6.5-11.5a6.5 6.5 0 1 1 13 0C18.5 14.5 12 21 12 21Z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
      );
    case "award":
    case "established":
    case "trophy":
    case "badge":
    case "quality":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="8" r="5" />
          <path d="m8.5 12-1 9 4.5-2 4.5 2-1-9" />
        </svg>
      );
    case "shield":
    case "shield-check":
    case "warranty":
    case "guarantee":
    case "trust":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "phone-support":
    case "phone":
    case "support":
    case "call":
    case "headset":
    case "24-7":
    case "response":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          <path d="M14 2a8 8 0 0 1 8 8M14 6a4 4 0 0 1 4 4" />
        </svg>
      );
    case "clock":
    case "time":
    case "timing":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15 15" />
        </svg>
      );
    default:
      return <ServiceIcon name={type || "clock"} />;
  }
}

function renderExploreIcon(type) {
  switch (type) {
    case "ac":
    case "smart-ac":
    case "repair":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="4" width="20" height="12" rx="2" />
          <path d="M6 12h12" />
          <path d="M6 16v2" />
          <path d="M10 16v2" />
          <path d="M14 16v2" />
          <path d="M18 16v2" />
        </svg>
      );
    case "amc":
    case "contract":
    case "maintenance":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <path d="m9 15 2 2 4-4" />
        </svg>
      );
    default:
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
  }
}

function RichText({ content }) {
  if (typeof content === "string") return content;
  if (!content) return null;

  if (content.href && content.text) {
    const isExternal =
      content.external === true || /^https?:\/\//i.test(content.href);

    return isExternal ? (
      <a
        className="service-landing__inline-link"
        href={content.href}
        target={content.newTab === false ? undefined : "_blank"}
        rel={content.newTab === false ? undefined : "noopener noreferrer"}
      >
        {content.strong ? <strong>{content.text}</strong> : content.text}
      </a>
    ) : (
      <Link className="service-landing__inline-link" href={content.href} prefetch={false}>
        {content.strong ? <strong>{content.text}</strong> : content.text}
      </Link>
    );
  }

  if (Array.isArray(content.parts)) {
    return content.parts.map((part, index) => {
      if (typeof part === "string") {
        return <span key={index}>{part}</span>;
      }

      if (!part) return null;

      if (part.strong && !part.href) {
        return <strong key={index}>{part.text}</strong>;
      }

      if (part.href) {
        const isExternal =
          part.external === true || /^https?:\/\//i.test(part.href);

        return isExternal ? (
          <a
            key={index}
            className="service-landing__inline-link"
            href={part.href}
            target={part.newTab === false ? undefined : "_blank"}
            rel={part.newTab === false ? undefined : "noopener noreferrer"}
          >
            {part.strong ? <strong>{part.text}</strong> : part.text}
          </a>
        ) : (
          <Link
            key={index}
            className="service-landing__inline-link"
            href={part.href} prefetch={false}
          >
            {part.strong ? <strong>{part.text}</strong> : part.text}
          </Link>
        );
      }

      return <span key={index}>{part.text}</span>;
    });
  }

  return content.text || null;
}

const defaultHighlights = [
  {
    icon: "clock",
    title: "Serving since 2010",
    description: "Established local service provider",
  },
  {
    icon: "home",
    title: "Residential & commercial",
    description: "Homes, offices and facilities",
  },
  {
    icon: "location",
    title: "Dubai service coverage",
    description: "Other emirates by arrangement",
  },
];

function AboutHeroSection({
  content,
  contact,
  onPrimaryAction,
  tone = "white",
  contentWidth,
  imageWidth,
  textWidth,
  aspectRatio,
  imageAspectRatio,
  showPhone,
  showCall,
  showWhatsapp,
  cta,
}) {
  const toTitleCase = usePageHeadingFormatter();
  const [failedSources, setFailedSources] = useState(() => new Set());

  if (!content) return null;

  const image = content.image || {};
  const imageId = image.id || image.src || "";
  const cloudflareSrc = imageId
    ? getCloudflareImageUrl(imageId, "public")
    : "";
  const cloudflareSrcSet = imageId
    ? getCloudflareImageSrcSet(imageId)
    : undefined;
  const fallbackSrc = image.src || "";

  const canUseCloudflare =
    Boolean(cloudflareSrc) && !failedSources.has(cloudflareSrc);
  const canUseFallback =
    Boolean(fallbackSrc) && !failedSources.has(fallbackSrc);

  const imageSrc = canUseCloudflare
    ? cloudflareSrc
    : canUseFallback
      ? fallbackSrc
      : "";

  const imageSrcSet = imageSrc === cloudflareSrc ? cloudflareSrcSet : undefined;

  const effectiveTone = content.tone || tone || "white";
  const effectiveAspectRatio = aspectRatio ?? imageAspectRatio ?? content.aspectRatio ?? image.aspectRatio;

  const buttonStyle = content.buttonStyle || "classic"; // "classic" (old SVG buttons) | "modern" (pill buttons)

  const ctaConfig =
    (typeof cta === "object" && cta) ||
    (typeof content?.cta === "object" && content.cta) ||
    {};

  const isPhoneEnabled =
    (showPhone ?? showCall ?? content.showPhone ?? content.showCall ?? ctaConfig.showPhone ?? ctaConfig.showCall) !== false &&
    ctaConfig.phone !== "" &&
    ctaConfig.phone !== false &&
    content.phone !== false &&
    content.phone !== "";

  const isWhatsappEnabled =
    (showWhatsapp ?? content.showWhatsapp ?? ctaConfig.showWhatsapp) !== false &&
    ctaConfig.whatsapp !== "" &&
    ctaConfig.whatsapp !== false &&
    content.whatsapp !== false &&
    content.whatsapp !== "";

  const phoneLink =
    ctaConfig.phone ||
    content.phone ||
    (contact?.phone
      ? `tel:+${String(contact.phone).replace(/[^0-9]/g, "")}`
      : "tel:+971507464712");

  const whatsappLink =
    ctaConfig.whatsapp ||
    content.whatsapp ||
    (contact?.whatsapp
      ? `https://api.whatsapp.com/send?phone=+${String(contact.whatsapp).replace(/[^0-9]/g, "")}&text=Hello`
      : "https://api.whatsapp.com/send?phone=+971507464712&text=Hello");

  const hasPrimaryAction =
    Boolean(content.primaryAction) && typeof onPrimaryAction === "function";
  const hasSecondaryAction =
    Boolean(content.secondaryAction) && Boolean(contact?.whatsapp);
  const hasActions =
    buttonStyle === "classic"
      ? isPhoneEnabled || isWhatsappEnabled
      : hasPrimaryAction || hasSecondaryAction;

  const highlights = content.highlights || defaultHighlights;

  const paragraphs =
    Array.isArray(content.paragraphs) && content.paragraphs.length > 0
      ? content.paragraphs
      : content.paragraph
        ? [content.paragraph]
        : Array.isArray(content.intro) && content.intro.length > 0
          ? content.intro
          : content.intro
            ? [content.intro]
            : [];

  // Mutual automatic calculation: setting contentWidth calculates imageWidth and vice-versa
  const rawContentWidth =
    content.contentWidth ?? content.textWidth ?? contentWidth ?? textWidth;
  const rawImageWidth = content.imageWidth ?? imageWidth;

  const parsePercent = (val) => {
    if (typeof val === "number") return val;
    if (typeof val === "string") {
      const match = val.trim().match(/^([0-9.]+)\s*%?$/);
      if (match) return parseFloat(match[1]);
    }
    return null;
  };

  let textPercent = parsePercent(rawContentWidth);
  let imgPercent = parsePercent(rawImageWidth);

  if (textPercent != null && textPercent > 0 && textPercent < 100) {
    imgPercent = 100 - textPercent;
  } else if (imgPercent != null && imgPercent > 0 && imgPercent < 100) {
    textPercent = 100 - imgPercent;
  }

    let customStyle = undefined;
  if (textPercent != null && imgPercent != null) {
    if (textPercent === 50 && imgPercent === 50) {
      customStyle = undefined; // Matches CSS default (1fr 1fr) with zero layout shift
    } else {
      customStyle = {
        "--about-hero-text-width": `${textPercent}fr`,
        "--about-hero-image-width": `${imgPercent}fr`,
      };
    }
  }

  const imageFraction = (imgPercent ?? 50) / 100;
  const imageSizes = image.sizes ||
    `(max-width: 681px) calc(100vw - 32px), (max-width: 768px) 650px, ` +
    `(max-width: 991px) min(650px, calc(100vw - 64px)), ` +
    `(max-width: 1422px) calc((95.5vw - 64px) * ${imageFraction}), ` +
    `${Math.round(1312 * imageFraction)}px`;

  return (
    <section
      className={`service-landing__section service-about-hero is-${effectiveTone}`}
      id={content.id}
    >
      <div className="service-about-hero__container" style={customStyle}>
        <div className="service-about-hero__content">
          <h1 className="service-about-hero__title">
            {toTitleCase(content.title)}
          </h1>

          {content.subtitle && !content.hideSubtitle && (
            <h2 className="service-about-hero__subtitle">
              {toTitleCase(content.subtitle)}
            </h2>
          )}

          {paragraphs.map((para, index) => (
            <p key={index} className="service-about-hero__paragraph">
              <RichText content={para} />
            </p>
          ))}

          {highlights && highlights.length > 0 && (
            <div className="service-about-hero__highlights">
              {highlights.map((item, index) => (
                <div key={index} className="service-about-hero__highlight-item">
                  <div
                    className="service-about-hero__highlight-icon"
                    aria-hidden="true"
                  >
                    {renderHighlightIcon(item.icon)}
                  </div>
                  <div className="service-about-hero__highlight-text">
                    <strong className="service-about-hero__highlight-title">
                      {item.title}
                    </strong>
                    {item.description && (
                      <span className="service-about-hero__highlight-desc">
                        {item.description}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {hasActions && (
            <div className="service-about-hero__actions">
              {buttonStyle === "classic" ? (
                <>
                  {isPhoneEnabled && <CallNowButton phone={phoneLink} />}
                  {isWhatsappEnabled && (
                    <WhatsappIconButton whatsapp={whatsappLink} />
                  )}
                </>
              ) : (
                <>
                  {hasPrimaryAction && (
                    <button
                      type="button"
                      className="service-landing__button is-cyan"
                      onClick={() => onPrimaryAction(content.bookingLabel)}
                    >
                      {content.primaryAction}
                    </button>
                  )}

                  {hasSecondaryAction && (
                    <a
                      className="service-landing__button is-whatsapp"
                      href={`https://wa.me/${contact.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon className="service-landing__button-icon" />
                      {content.secondaryAction}
                    </a>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {imageSrc ? (
          <div className="service-about-hero__media-wrapper">
            <div
              className="service-about-hero__media"
              style={image.bg || effectiveAspectRatio ? {
                ...(image.bg ? { background: image.bg } : {}),
                ...(effectiveAspectRatio ? { "--hero-media-aspect-ratio": String(effectiveAspectRatio) } : {}),
              } : undefined}
            >
              <ServiceImage
                className="service-about-hero__image"
                src={imageSrc}
                srcSet={imageSrcSet}
                sizes={imageSizes}
                alt={image.alt || ""}
                width={image.width || 800}
                height={image.height || 600}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                style={{
                  objectPosition: image.position || "center",
                  objectFit: image.fit || undefined,
                  padding: image.padding || undefined,
                }}
                onError={() => {
                  setFailedSources((prev) => {
                    const next = new Set(prev);
                    next.add(imageSrc);
                    return next;
                  });
                }}
              />
              {!image.hideOverlay && image.fit !== "contain" && (
                <div
                  className="service-about-hero__image-overlay"
                  aria-hidden="true"
                />
              )}
            </div>
          </div>
        ) : (content.brandName || image.brandName) ? (
          <div className="service-about-hero__media-wrapper">
            <div className="service-about-hero__brand-placeholder"
              style={effectiveAspectRatio ? { "--hero-media-aspect-ratio": String(effectiveAspectRatio) } : undefined}>
              <div className="service-about-hero__brand-badge">
                <span className="service-about-hero__brand-title">
                  {content.brandName || image.brandName}
                </span>
                <span className="service-about-hero__brand-tag">
                  {content.brandTag || image.brandTag || "Appliance Care & Repair Specialists"}
                </span>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {content.exploreServices && (
        <div className="service-about-hero__explore-wrapper">
          <div className="service-about-hero__explore-container">
            <div className="service-about-hero__explore-divider" aria-hidden="true" />
            <h3 className="service-about-hero__explore-title">
              {toTitleCase(content.exploreServices.title || "Explore Our Services")}
            </h3>
            <div className="service-about-hero__explore-grid">
              {content.exploreServices.items?.map((item, index) => {
                const isExternal = item.href?.startsWith("http");
                const CardTag = item.href ? (isExternal ? "a" : Link) : "div";
                const cardProps = item.href
                  ? isExternal
                    ? { href: item.href, target: "_blank", rel: "noopener noreferrer" }
                    : { href: item.href, prefetch: false }
                  : {};

                return (
                  <CardTag
                    key={index}
                    className={`service-about-hero__explore-card${item.active ? " is-active" : ""}`}
                    {...cardProps}
                  >
                    <div className="service-about-hero__explore-icon" aria-hidden="true">
                      {renderExploreIcon(item.icon)}
                    </div>
                    <div className="service-about-hero__explore-text">
                      <span className="service-about-hero__explore-name">{item.title}</span>
                      <span className="service-about-hero__explore-desc">{item.description}</span>
                    </div>
                  </CardTag>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default memo(AboutHeroSection);
