"use client";
import { usePageHeadingFormatter } from "./PageHeadingContext";


import { memo } from "react";
import { ScrollSlide } from "../Animations/ScrollAnimation";
import SectionHeader from "./SectionHeader";

function formatPlanTitle(title) {
  if (!title) return "";
  const match = String(title).match(/^(.*?)(\s*\([^)]+\))\s*$/);
  if (match) {
    return (
      <>
        <span className="service-landing__contract-name">{match[1]}</span>{" "}
        <span className="service-landing__contract-duration">{match[2].trim()}</span>
      </>
    );
  }
  return title;
}

function PlanCardsSection({ content, onAction, tone = "soft", dark }) {
  const toTitleCase = usePageHeadingFormatter();
  if (!content?.plans?.length) return null;

  const resolvedTone = dark !== undefined ? (dark ? "dark" : "white") : tone;
  const isDark = resolvedTone === "dark";

  return (
    <section
      className={`service-landing__section service-landing__contracts is-${resolvedTone}`}
      id={content.id}
    >
      {isDark && <div className="service-landing__dark-glow" aria-hidden="true" />}
      <div className="service-landing__container">
        <SectionHeader content={content} light={isDark} />

        <div className="service-landing__contracts-grid">
          {content.plans.map((plan, index) => (
            <ScrollSlide
              direction="up"
              delay={(index % 3) * 0.08}
              key={plan.title}
            >
              <article
                className={`service-landing__contract-card ${
                  index === content.featuredIndex ? "is-featured" : ""
                }`}
              >
                {plan.badge && (
                  <span className="service-landing__contract-badge">
                    {plan.badge}
                  </span>
                )}
                <div className="service-landing__contract-icon" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3>{formatPlanTitle(toTitleCase(plan.title))}</h3>
                <p>{plan.tagline}</p>
                <ul>
                  {(plan.features || plan.items || []).map((feature) => (
                    <li key={feature}>
                      <span aria-hidden="true">{"\u2713"}</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="service-landing__button is-contract is-full"
                  onClick={() => onAction && onAction(plan.title)}
                >
                  {(plan.actionLabel || content.actionLabel || "Inquire Plan").replace(/\s*(→|->)\s*$/, "")}{" "}
                  <span aria-hidden="true">{"\u2192"}</span>
                </button>
              </article>
            </ScrollSlide>
          ))}
        </div>

        {content.footnote && (
          <p className="service-landing__footnote">{content.footnote}</p>
        )}
      </div>
    </section>
  );
}

export default memo(PlanCardsSection);
