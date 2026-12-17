"use client";
import { usePageHeadingFormatter } from "./PageHeadingContext";


import { memo } from "react";
import Link from "next/link";
import { ScrollSlide } from "../Animations/ScrollAnimation";
import SectionHeader from "./SectionHeader";
import ServiceIcon from "./ServiceIcon";
import CallNowButton from "../Buttons/CallNowButton";
import WhatsappIconButton from "../Buttons/WhatsappIconButton";

function Description({ value }) {
	if (!value) return null;

	if (typeof value === "string") {
		return <p>{value}</p>;
	}

	if (value.parts?.length) {
		return (
			<p>
				{value.parts.map((part, index) => {
					if (typeof part === "string") {
						return part;
					}

					const content = part.strong ? (
						<strong>{part.text}</strong>
					) : (
						part.text
					);

					if (!part?.href) {
						return content || null;
					}

					if (part.external) {
						return (
							<a
								key={`${part.text}-${index}`}
								href={part.href}
								target="_blank"
								rel="noopener noreferrer"
							>
								{content}
							</a>
						);
					}

					return (
						<Link key={`${part.text}-${index}`} href={part.href} prefetch={false}>
							{content}
						</Link>
					);
				})}
			</p>
		);
	}

	return null;
}

function NumberedGridSection({
	content,
	tone = "white",
	columns = "four",
	variant,
	onAction,
	showCta,
	cta,
	contact,
	showPhone,
	showWhatsapp,
}) {
  const toTitleCase = usePageHeadingFormatter();
	if (!content?.items?.length) return null;

	const hasExplicitShowCta = typeof showCta === "boolean";
	const isCtaEnabled = hasExplicitShowCta
		? showCta
		: Boolean(
				content?.showCta !== undefined
					? content.showCta
					: (content?.cta || cta)
			);

	let phoneUrl = "";
	let whatsappUrl = "";

	if (isCtaEnabled) {
		const hasContentCta = Boolean(
			typeof content?.cta === "object" && content?.cta
		);
		const hasPropCta = Boolean(typeof cta === "object" && cta);
		const hasExplicitCta = hasContentCta || hasPropCta;

		const getCleanUrl = (val) => {
			if (typeof val === "string") return val.trim();
			if (typeof val === "object" && val?.href) return String(val.href).trim();
			return "";
		};

		if (hasPropCta && getCleanUrl(cta.phone)) {
			phoneUrl = getCleanUrl(cta.phone);
		} else if (hasContentCta && getCleanUrl(content.cta.phone)) {
			phoneUrl = getCleanUrl(content.cta.phone);
		} else if (content?.phone) {
			phoneUrl = getCleanUrl(content.phone);
		} else if (!hasExplicitCta && contact?.phone) {
			phoneUrl = `tel:+${String(contact.phone).replace(/[^0-9]/g, "")}`;
		}

		if (phoneUrl && !phoneUrl.startsWith("tel:") && !phoneUrl.startsWith("http")) {
			phoneUrl = `tel:+${phoneUrl.replace(/[^0-9]/g, "")}`;
		}

		if (hasPropCta && getCleanUrl(cta.whatsapp)) {
			whatsappUrl = getCleanUrl(cta.whatsapp);
		} else if (hasContentCta && getCleanUrl(content.cta.whatsapp)) {
			whatsappUrl = getCleanUrl(content.cta.whatsapp);
		} else if (content?.whatsapp) {
			whatsappUrl = getCleanUrl(content.whatsapp);
		} else if (!hasExplicitCta && contact?.whatsapp) {
			whatsappUrl = `https://api.whatsapp.com/send?phone=+${String(contact.whatsapp).replace(/[^0-9]/g, "")}&text=Hello`;
		}

		if (whatsappUrl && !whatsappUrl.startsWith("http")) {
			whatsappUrl = `https://api.whatsapp.com/send?phone=+${whatsappUrl.replace(/[^0-9]/g, "")}&text=Hello`;
		}

		const ctaConfig = (typeof cta === "object" && cta) || {};
		if (showPhone === false || ctaConfig.showPhone === false) {
			phoneUrl = "";
		}
		if (showWhatsapp === false || ctaConfig.showWhatsapp === false) {
			whatsappUrl = "";
		}
	}

	const hasPhone = Boolean(phoneUrl);
	const hasWhatsapp = Boolean(whatsappUrl);
	const showAnyCta = isCtaEnabled && (hasPhone || hasWhatsapp);

	const effectiveVariant = variant || content?.variant || "default";

	if (effectiveVariant === "timeline") {
		return (
			<section
				className={`service-landing__section service-landing__timeline-section is-${tone}`}
				id={content?.id}
			>
				<div className="service-landing__container">
					<header className="service-landing__timeline-header">
						{content.eyebrow && (
							<span className="service-landing__timeline-eyebrow">
								{content.eyebrow}
							</span>
						)}
						{content.title && <h2>{toTitleCase(content.title)}</h2>}
						{content.description && <p>{content.description}</p>}
					</header>

					<div className="service-landing__timeline-grid">
						{content.items.map((item, index) => (
							<ScrollSlide
								direction="up"
								delay={(index % 3) * 0.08}
								key={`${item.title}-${index}`}
							>
								<article className="service-landing__timeline-step">
									<div className="service-landing__timeline-icon" aria-hidden="true">
										<ServiceIcon name={item.icon || "check"} />
									</div>
									<h3>
										{index + 1}. {toTitleCase(item.title)}
									</h3>
									<Description value={item.description} />
								</article>
							</ScrollSlide>
						))}
					</div>

					{content.actionLabel && onAction && (
						<div className="service-landing__timeline-cta-wrap">
							<button
								type="button"
								className="service-landing__timeline-cta"
								onClick={() => onAction(content.actionLabel)}
							>
								<ServiceIcon name={content.actionIcon || "wrench"} />
								<span>{content.actionLabel}</span>
							</button>
						</div>
					)}
				</div>
			</section>
		);
	}

	return (
		<section className={`service-landing__section is-${tone}`} id={content?.id}>
			<div className="service-landing__container">
				<SectionHeader content={content} light={tone === "dark"} />

				<div className={`service-landing__number-grid is-${columns}${content.items?.length === 5 ? " has-5-items" : ""}`}>
					{content.items.map((item, index) => (
						<ScrollSlide
							direction="up"
							delay={(index % 4) * 0.05}
							key={`${item.title}-${index}`}
						>
							<article className={`service-landing__number-card${!item.description ? " is-compact" : ""}`}>
								<span aria-hidden="true">
									{String(index + 1).padStart(2, "0")}
								</span>

								<h3>{toTitleCase(item.title)}</h3>

								<Description value={item.description} />
							</article>
						</ScrollSlide>
					))}
				</div>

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

export default memo(NumberedGridSection);
