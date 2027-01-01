"use client";
import { usePageHeadingFormatter } from "./PageHeadingContext";


import { memo } from "react";
import Link from "next/link";
import { ScrollSlide } from "../Animations/ScrollAnimation";
import SectionHeader from "./SectionHeader";
import CallNowButton from "../Buttons/CallNowButton";
import WhatsappIconButton from "../Buttons/WhatsappIconButton";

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

        const linkContent = part.strong ? (
          <strong>{part.text}</strong>
        ) : (
          part.text
        );

        return isExternal ? (
          <a
            key={index}
            className="service-landing__inline-link"
            href={part.href}
            target={part.newTab === false ? undefined : "_blank"}
            rel={part.newTab === false ? undefined : "noopener noreferrer"}
          >
            {linkContent}
          </a>
        ) : (
          <Link
            key={index}
            className="service-landing__inline-link"
            href={part.href} prefetch={false}
          >
            {linkContent}
          </Link>
        );
      }

      return <span key={index}>{part.text}</span>;
    });
  }

  return content.text || null;
}

function ContentCardSection({
  content,
  tone = "soft",
  showCta,
  cta,
  contact,
  plain = false,
}) {
  const toTitleCase = usePageHeadingFormatter();
  if (!content) return null;

  const isCtaEnabled = Boolean(
    content?.showCta === false
      ? false
      : (content?.showCta ?? showCta ?? (content?.cta || cta))
  );

  let phoneUrl = "";
  let whatsappUrl = "";

  if (isCtaEnabled) {
    const hasContentCta = Boolean(
      typeof content?.cta === "object" && content?.cta
    );
    const hasExplicitCta = Boolean(
      hasContentCta || (typeof cta === "object" && cta)
    );

    const ctaConfig =
      (hasContentCta && content.cta) ||
      (typeof cta === "object" && cta) ||
      {};

    const getCleanUrl = (val) => {
      if (typeof val === "string") return val.trim();
      return "";
    };

    // Phone URL resolution: empty string or false suppresses the button
    if ("phone" in ctaConfig) {
      phoneUrl = getCleanUrl(ctaConfig.phone);
    } else if ("phone" in content) {
      phoneUrl = getCleanUrl(content.phone);
    } else if (!hasExplicitCta && contact?.phone) {
      phoneUrl = `tel:+${String(contact.phone).replace(/[^0-9]/g, "")}`;
    }

    if (phoneUrl && !phoneUrl.startsWith("tel:") && !phoneUrl.startsWith("http")) {
      phoneUrl = `tel:+${phoneUrl.replace(/[^0-9]/g, "")}`;
    }

    // WhatsApp URL resolution: empty string or false suppresses the button
    if ("whatsapp" in ctaConfig) {
      whatsappUrl = getCleanUrl(ctaConfig.whatsapp);
    } else if ("whatsapp" in content) {
      whatsappUrl = getCleanUrl(content.whatsapp);
    } else if (!hasExplicitCta && contact?.whatsapp) {
      whatsappUrl = `https://api.whatsapp.com/send?phone=+${String(contact.whatsapp).replace(/[^0-9]/g, "")}&text=Hello`;
    }

    if (whatsappUrl && !whatsappUrl.startsWith("http")) {
      whatsappUrl = `https://api.whatsapp.com/send?phone=+${whatsappUrl.replace(/[^0-9]/g, "")}&text=Hello`;
    }
  }

  const hasPhone = Boolean(phoneUrl);
  const hasWhatsapp = Boolean(whatsappUrl);
  const showAnyCta = isCtaEnabled && (hasPhone || hasWhatsapp);
  const isPlain = Boolean(content.plain || plain);

  return (
    <section className={`service-landing__section is-${tone}`} id={content.id}>
      <div className="service-landing__narrow">
        <SectionHeader content={content} light={tone === "dark"} />
        {Array.isArray(content.cards) && content.cards.length > 0 ? (
          <div className="service-landing__action-grid is-two">
            {content.cards.map((card, index) => (
              <ScrollSlide key={index} direction="up" delay={index * 0.1}>
                <article className="service-landing__action-card">
                  <div className="service-landing__action-card-content">
                    {card.title && (
                      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem", color: "#111827" }}>
                        {toTitleCase(card.title)}
                      </h3>
                    )}
                    {card.description && (
                      <p style={{ margin: 0, color: "#374151", lineHeight: 1.65 }}>
                        <RichText content={card.description} />
                      </p>
                    )}
                    {card.paragraphs?.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex} style={{ margin: "0.75rem 0 0", color: "#374151", lineHeight: 1.65 }}>
                        <RichText content={paragraph} />
                      </p>
                    ))}
                  </div>
                </article>
              </ScrollSlide>
            ))}
          </div>
        ) : isPlain ? (
          <ScrollSlide direction="up">
            <div className="service-landing__center-copy">
              {content.lead && <strong><RichText content={content.lead} /></strong>}
              {content.paragraphs?.map((paragraph, index) => (
                <p key={index}>
                  <RichText content={paragraph} />
                </p>
              ))}
            </div>
          </ScrollSlide>
        ) : (
          <ScrollSlide direction="up">
            <article className="service-landing__statement-card">
              {content.lead && <strong><RichText content={content.lead} /></strong>}
              {content.paragraphs?.map((paragraph, index) => (
                <p key={index}>
                  <RichText content={paragraph} />
                </p>
              ))}
            </article>
          </ScrollSlide>
        )}

        {showAnyCta && (
          <ScrollSlide direction="up" delay={0.24}>
            <div className="service-landing__cta-actions">
              {hasPhone && <CallNowButton phone={phoneUrl} />}
              {hasWhatsapp && <WhatsappIconButton whatsapp={whatsappUrl} />}
            </div>
          </ScrollSlide>
        )}
      </div>
    </section>
  );
}

export default memo(ContentCardSection);
