"use client";
import { toTitleCase } from "../../utils/titleCase";


import { memo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import "./HomeHero.css";

const defaultTitleLines = [
  { text: "Fast, Reliable, Air Conditioning," },
  { text: " Appliances and Commercial Equipment", accent: true },
  { text: "Maintenance Services in Dubai" },
];

const defaultFeatures = [
  "Domestic & Commercial Repair",
  "AC, Kitchen & Laundry Services",
  "Same-Day Expert Support",
];

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.36 1.78.7 2.61a2 2 0 0 1-.45 2.11L8.09 9.71a16 16 0 0 0 6.2 6.2l1.27-1.27a2 2 0 0 0 2.11-.45c.83.34 1.71.58 2.61.7A2 2 0 0 1 22 16.92Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HomeHero({
  eyebrow = "",
  titleLines = defaultTitleLines,
  description = ["In a world where technology is seamlessly integrated into our daily lives, FAJ Technical Services L.L.C has been a leader in innovation since 2010.","Initially focused on air conditioning systems, refrigeration units, commercial kitchen equipment, and coffee machines installation and repair, we have since grown into a major technical services solutions provider.", "Today, we serve homes, businesses, and industries across Dubai, UAE, offering maintenance service agreements and more."],
  features = defaultFeatures,
  image = {
    id: "new-homepage-design-images/hero-image-desktop",
    src: "/img/new-homepage-design-images/hero-image-desktop.webp",
    alt: "FAJ Technical Services technician in Dubai",
    width: 2700,
    height: 1500,
  },
  primaryAction = {
    label: "Book a Service Today",
    to: "/contact-us/",
  },
  secondaryAction = {
    label: "7-Day Call Response",
    href: "tel:+971507464712",
  },
}) {
  const [useFallback, setUseFallback] = useState(false);

  return (
		<section className="faj-home-hero" aria-labelledby="faj-home-hero-title">
			<div className="faj-home-hero__media">
				<Image
					src="https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/new-homepage-design-images/hero-image-desktop/full"
					sizes="(max-width: 1199px) max(1800px, 180svh), max(100vw, 180svh)"
					alt={image.alt}
					width={image.width}
					height={image.height}
					preload
					fetchPriority="high"
					quality={75}
					unoptimized={useFallback}
					decoding="async"
					onError={() => {
						if (!useFallback) {
							setUseFallback(true);
						}
					}}
				/>
			</div>

			<div className="faj-home-hero__container">
				<div className="faj-home-hero__content">
					{eyebrow && (
						<p className="faj-home-hero__eyebrow">
							<span aria-hidden="true" />
							{eyebrow}
						</p>
					)}

					<h1 id="faj-home-hero-title" className="faj-home-hero__title">
						{titleLines.map((line, index) => (
							<span
								key={line.text}
								className={
									line.accent ? "faj-home-hero__title-accent" : undefined
								}
							>
								{toTitleCase(line.text.trim())}{index < titleLines.length - 1 ? " " : null}
							</span>
						))}
					</h1>

					<div className="faj-home-hero__description">
						{(Array.isArray(description) ? description : [description]).map(
							(paragraph, index) => <p key={index}>{paragraph}</p>
						)}
					</div>

					<ul className="faj-home-hero__features" aria-label="Service benefits">
						{features.map((feature) => (
							<li key={feature}>
								<span aria-hidden="true" />
								{feature}
							</li>
						))}
					</ul>

					<div className="faj-home-hero__actions">
						{primaryAction && (
							<Link
								className="faj-home-hero__primary-action"
								href={primaryAction.to} prefetch={false}
							>
								{primaryAction.label}
								<ArrowIcon />
							</Link>
						)}

						{secondaryAction && (
							<a
								className="faj-home-hero__secondary-action"
								href={secondaryAction.href}
							>
								<PhoneIcon />
								{secondaryAction.label}
							</a>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}

export default memo(HomeHero);
