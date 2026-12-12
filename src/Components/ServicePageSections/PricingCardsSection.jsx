"use client";
import { toTitleCase } from "../../utils/titleCase";


import ServiceImage from "../Common/ServiceImage";


import { memo, useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
	getCloudflareImageSrcSet,
	getCloudflareImageUrl,
} from "../../utils/cloudflareImages";
import { ScrollSlide } from "../Animations/ScrollAnimation";
import SectionHeader from "./SectionHeader";


function renderSafeText(val) {
	if (val === null || val === undefined) return null;
	if (typeof val === 'string' || typeof val === 'number') return val;
	if (Array.isArray(val.parts)) {
		return val.parts.map((p) => (typeof p === 'string' ? p : p.text || '')).join('');
	}
	return val.text || String(val);
}

function PricingCardsSection({ content, onAction, tone = "white", imageQuality }) {
	const [activeItem, setActiveItem] = useState(null);

	const closePopup = useCallback(() => {
		setActiveItem(null);
	}, []);

	useEffect(() => {
		if (!activeItem || typeof window === "undefined") return undefined;

		const scrollY = window.scrollY;
		const html = document.documentElement;
		const body = document.body;

		const previousHtmlOverflow = html.style.overflow;
		const previousBodyOverflow = body.style.overflow;
		const previousBodyPosition = body.style.position;
		const previousBodyTop = body.style.top;
		const previousBodyWidth = body.style.width;

		html.style.overflow = "hidden";
		body.style.overflow = "hidden";
		body.style.position = "fixed";
		body.style.top = `-${scrollY}px`;
		body.style.width = "100%";

		const handleKeyDown = (event) => {
			if (event.key === "Escape") {
				closePopup();
			}
		};

		window.addEventListener("keydown", handleKeyDown);

		return () => {
			html.style.overflow = previousHtmlOverflow;
			body.style.overflow = previousBodyOverflow;
			body.style.position = previousBodyPosition;
			body.style.top = previousBodyTop;
			body.style.width = previousBodyWidth;

			window.removeEventListener("keydown", handleKeyDown);
			window.scrollTo(0, scrollY);
		};
	}, [activeItem, closePopup]);

	if (!content?.items?.length) return null;

	return (
		<>
			<section className={`service-landing__section is-${content?.tone || tone || "white"}`}>
				<div className="service-landing__container">
					<SectionHeader content={content} />

					<div className="service-landing__pricing-grid">
						{content.items.map((item, index) => {
							const hasPopupContent =
								Boolean(item.popup?.title) &&
								Array.isArray(item.popup?.sections) &&
								item.popup.sections.length > 0;

							const hasAnySubtitle = content.items?.some((i) => Boolean(i.subtitle));

							const imgObj = typeof item.image === "object" && item.image ? item.image : null;
							const imageKey = imgObj ? (imgObj.id || imgObj.src) : item.image;
							const imgSrc = imageKey ? getCloudflareImageUrl(imageKey, "public") : "";
							const imgSrcSet = imageKey ? getCloudflareImageSrcSet(imageKey) : undefined;

							return (
								<ScrollSlide
									direction="up"
									delay={(index % 3) * 0.08}
									key={item.title}
								>
									<article className={`service-landing__price-card ${item.image ? "has-image" : ""}`}>
										{item.image && (
											<div className="service-landing__price-card-image">
												<ServiceImage
													src={imgSrc}
													srcSet={imgSrcSet}
													sizes="(max-width: 680px) calc(100vw - 32px), (max-width: 1050px) calc((100vw - 80px) / 2), (max-width: 1440px) calc((100vw - 96px) / 3), 448px"
													alt={item.title}
													quality={imageQuality}
													loading="lazy"
													fetchPriority="low"
													decoding="async"
													width={400}
													height={220}
												/>
											</div>
										)}
										<div className="service-landing__price-card-body">
											{item.badge && !item.image && (
												<span className="service-landing__card-badge">
													{item.badge || content.defaultBadge}
												</span>
											)}

											<div className="service-landing__price-card-header">
												<h3>{toTitleCase(item.title)}</h3>

												{hasAnySubtitle ? (
													<small className={!item.subtitle ? "is-placeholder" : ""}>
														{item.subtitle || <span aria-hidden="true">&nbsp;</span>}
													</small>
												) : (
													item.subtitle && <small>{item.subtitle}</small>
												)}
											</div>

											<div className="service-landing__price-card-cost-row">
												<strong className="service-landing__price">
													{(item.pricePrefix ?? content.pricePrefix) && (
														<>{item.pricePrefix ?? content.pricePrefix} </>
													)}
													<em>{item.price}</em>
												</strong>

												{item.warranty && (
													<span className="service-landing__price-card-warranty">
														{item.warranty}
													</span>
												)}
											</div>

											{item.image && (
												<div className="service-landing__price-card-divider" aria-hidden="true" />
											)}

											<p>{renderSafeText(item.description)}</p>
										</div>

										<div className="service-landing__price-card-actions">
											<button
												type="button"
												className="service-landing__button is-dark"
												onClick={() => onAction(item.title)}
											>
												{content.actionLabel}
											</button>

											{hasPopupContent && (
												<button
													type="button"
													className="service-landing__price-read-more"
													onClick={() => setActiveItem(item)}
													aria-haspopup="dialog"
												>
													Read more
													<span aria-hidden="true">→</span>
												</button>
											)}
										</div>
									</article>
								</ScrollSlide>
							);
						})}
					</div>
				</div>
			</section>

			{activeItem?.popup &&
				typeof document !== "undefined" &&
				createPortal(
					<div
						className="service-landing__modal-backdrop"
						onMouseDown={(event) => {
							if (event.target === event.currentTarget) {
								closePopup();
							}
						}}
					>
						<div
							className="service-landing__modal service-landing__pricing-modal"
							role="dialog"
							aria-modal="true"
							aria-labelledby="pricing-popup-title"
						>
							<button
								type="button"
								className="service-landing__modal-close"
								onClick={closePopup}
								aria-label="Close popup"
							>
								×
							</button>

							<span className="service-landing__modal-eyebrow">
								{activeItem.badge || content.defaultBadge}
							</span>

							<h2 id="pricing-popup-title">{toTitleCase(activeItem.popup.title)}</h2>

							<div className="service-landing__pricing-modal-content">
								{(activeItem.popup?.sections || []).map((section, sectionIndex) => (
									<section
										className="service-landing__pricing-modal-section"
										key={`${activeItem.title}-${sectionIndex}`}
									>
										{section.heading && <h3>{toTitleCase(section.heading)}</h3>}

										{section.items?.length > 0 && (
											<ul>
												{section.items.map((listItem) => (
													<li key={listItem}>
														<span aria-hidden="true">✓</span>
														<span>{listItem}</span>
													</li>
												))}
											</ul>
										)}

										{section.label && section.text && (
											<div className="service-landing__pricing-modal-note">
												<strong>{section.label}</strong>
												<p>{renderSafeText(section.text)}</p>
											</div>
										)}
									</section>
								))}
							</div>
						</div>
					</div>,
					document.body,
				)}
		</>
	);
}

export default memo(PricingCardsSection);
