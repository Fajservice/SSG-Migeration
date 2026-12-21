"use client";
import { usePageHeadingFormatter } from "./PageHeadingContext";


import { memo, useMemo, useState } from "react";
import Link from "next/link";
import getBrandServiceRoute from "../../data/servicePages/brandServiceRoutes";
import { ScrollSlide } from "../Animations/ScrollAnimation";
import SectionHeader from "./SectionHeader";
import CallNowButton from "../Buttons/CallNowButton";
import WhatsappIconButton from "../Buttons/WhatsappIconButton";

function SearchableDirectorySection({
  content,
  onAction,
  tone = "white",
  variant = "default",
  columns,
  showCta,
  cta,
  contact,
}) {
  const toTitleCase = usePageHeadingFormatter();
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const rawItems = content?.items || content?.locations || [];

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return rawItems;

    return rawItems.filter((item) => {
      const itemDescription =
        item.description || content?.defaultItemDescription || "";

      const itemName = item.name || item.title || "";
      return `${itemName} ${itemDescription}`
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [content?.defaultItemDescription, query, rawItems]);

  if (!rawItems.length) return null;

  const initialCount = content.initialCount || 12;

  const visibleItems = showAll
    ? filteredItems
    : filteredItems.slice(0, initialCount);

  const isCompact = variant === "compact";

  const shouldShowSliderSearch =
    content.searchLabel || content.searchPlaceholder;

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

    const ctaConfig = {
      ...(hasContentCta ? content.cta : {}),
      ...(typeof cta === "object" && cta ? cta : {}),
    };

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

  return (
    <section
      className={`service-landing__section is-${tone}`}
      id={content.id}
    >
      <div className="service-landing__container">
        <SectionHeader
          content={content}
          light={tone === "dark"}
        />

        {shouldShowSliderSearch && (
          <label className="service-landing__brand-search">
            <span className="service-landing__sr-only">
              {content.searchLabel || "Search"}
            </span>

            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setShowAll(false);
              }}
              placeholder={
                content.searchPlaceholder || "Search..."
              }
            />
          </label>
        )}

        <div
          className={`service-landing__brand-grid${
            isCompact ? " is-compact" : ""
          }${
            content?.columns === "four" || columns === "four" || (!isCompact && visibleItems.length === 4 && !columns && !content?.columns)
              ? " is-four-columns"
              : content?.columns === "three" || columns === "three"
              ? " is-three-columns"
              : ""
          }`}
        >
          {visibleItems.map((item, index) => {
            const itemName = item.name || item.title || "";
            const itemPath = getBrandServiceRoute(
              itemName,
              item.href || item.path || item.link || item.to
            );
            const isExternal =
              item.external === true ||
              (itemPath && /^https?:\/\//i.test(itemPath));

            const hasDescription = Boolean(
              item.description || content.defaultItemDescription
            );
            const hasAction = Boolean(content.actionLabel && onAction);
            const isSimpleCard = !hasDescription && !hasAction;

            return (
              <ScrollSlide
                direction="up"
                delay={(index % 4) * 0.04}
                key={`${itemName}-${index}`}
              >
                {isCompact ? (
                  <div className="service-landing__directory-item">
                    {itemPath ? (
                      isExternal ? (
                        <a
                          className="service-landing__directory-link"
                          href={itemPath}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{itemName}</span>
                          <span aria-hidden="true">
                            {"\u2192"}
                          </span>
                        </a>
                      ) : (
                        <Link
                          className="service-landing__directory-link"
                          href={itemPath} prefetch={false}
                        >
                          <span>{itemName}</span>
                          <span aria-hidden="true">
                            {"\u2192"}
                          </span>
                        </Link>
                      )
                    ) : (
                      <div className="service-landing__directory-link is-static">
                        <span>{itemName}</span>
                        {item.showArrow && <span aria-hidden="true">{"\u2192"}</span>}
                      </div>
                    )}
                  </div>
                ) : (
                  <article
                    className={`service-landing__brand-card${
                      isSimpleCard ? " is-simple-card" : ""
                    }`}
                  >
                    <h3>
                      {toTitleCase(itemPath ? (
                        isExternal ? (
                          <a
                            href={itemPath}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span>{toTitleCase(itemName)}</span>
                            {toTitleCase(isSimpleCard && (
                              <span
                                className="service-landing__brand-card-arrow"
                                aria-hidden="true"
                              >
                                {toTitleCase("\u2192")}
                              </span>
                            ))}
                          </a>
                        ) : (
                          <Link href={itemPath} prefetch={false}>
                            <span>{toTitleCase(itemName)}</span>
                            {toTitleCase(isSimpleCard && (
                              <span
                                className="service-landing__brand-card-arrow"
                                aria-hidden="true"
                              >
                                {toTitleCase("\u2192")}
                              </span>
                            ))}
                          </Link>
                        )
                      ) : (
                        <span>{toTitleCase(itemName)}</span>
                      ))}
                    </h3>

                    {hasDescription && (
                      <p>
                        {item.description ||
                          content.defaultItemDescription}
                      </p>
                    )}

                    {hasAction && (
                      <button
                        type="button"
                        className="service-landing__action-link"
                        onClick={() =>
                          onAction(item.name)
                        }
                      >
                        {content.actionLabel}
                        <span aria-hidden="true">
                          {"\u2192"}
                        </span>
                      </button>
                    )}
                  </article>
                )}
              </ScrollSlide>
            );
          })}
        </div>

        {!visibleItems.length && (
          <p className="service-landing__empty">
            {content.emptyMessage || "No results found."}
          </p>
        )}

        {filteredItems.length > initialCount && (
          <div className="service-landing__center-action">
            <button
              type="button"
              className="service-landing__button is-dark"
              onClick={() =>
                setShowAll((current) => !current)
              }
            >
              {showAll
                ? content.showLessLabel || "Show Less"
                : /\(\d+\)/.test(content.showAllLabel || "")
                  ? content.showAllLabel
                  : `${
                      content.showAllLabel || "Show All"
                    } (${filteredItems.length})`}
            </button>
          </div>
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

export default memo(SearchableDirectorySection);
