"use client";

import { memo } from "react";
import Link from "next/link";
import {
  ScrollSlide,
  ScrollZoomText,
} from "../Animations/ScrollAnimation";
import { usePageHeadingFormatter } from "./PageHeadingContext";

function renderSafeText(val) {
  if (val === null || val === undefined) return null;
  if (typeof val === "string" || typeof val === "number") return val;
  if (Array.isArray(val.parts)) {
    return val.parts.map((p) => (typeof p === "string" ? p : p.text || "")).join("");
  }
  return val.text || String(val);
}

function renderRichPart(part, key) {
  if (part === null || part === undefined) return null;
  if (typeof part === "string" || typeof part === "number") return part;
  if (part.break) return <br key={key} />;
  if (part.strong && !part.href) {
    return <strong key={key}>{part.text}</strong>;
  }
  if (part.href) {
    const isExternal =
      part.external === true || /^https?:\/\//i.test(part.href);
    const linkContent = part.strong ? <strong>{part.text}</strong> : part.text;
    return isExternal ? (
      <a
        key={key}
        className="service-landing__inline-link"
        href={part.href}
        target={part.newTab === false ? undefined : "_blank"}
        rel={part.newTab === false ? undefined : "noopener noreferrer"}
      >
        {linkContent}
      </a>
    ) : (
      <Link key={key} className="service-landing__inline-link" href={part.href} prefetch={false}>
        {linkContent}
      </Link>
    );
  }
  return part.text || null;
}

function renderDescriptionContent(val) {
  if (val === null || val === undefined) return null;
  if (typeof val === "string" || typeof val === "number") return val;
  if (Array.isArray(val)) {
    return val.map((item, idx) => (
      <span key={idx}>{renderDescriptionContent(item)}</span>
    ));
  }
  if (Array.isArray(val.parts)) {
    return val.parts.map((part, idx) => renderRichPart(part, idx));
  }
  return renderRichPart(val, 0);
}

function SectionHeader({ content, light = false, headingLevel = 2 }) {
  const toTitleCase = usePageHeadingFormatter();
  if (!content?.title) return null;

  const Heading = `h${headingLevel}`;

  return (
    <header
      className={`service-landing__section-heading ${
        light ? "is-light" : ""
      }`}
    >
      {content.eyebrow && (
        <ScrollSlide direction="down">
          <span className="service-landing__eyebrow">
            {toTitleCase(renderSafeText(content.eyebrow))}
          </span>
        </ScrollSlide>
      )}

      <ScrollZoomText as="div" delay={0.08}>
        <Heading>{toTitleCase(renderSafeText(content.title))}</Heading>
      </ScrollZoomText>

      {content.description && <p>{renderDescriptionContent(content.description)}</p>}

      <span
        className="service-landing__heading-line"
        aria-hidden="true"
      />
    </header>
  );
}

export default memo(SectionHeader);
