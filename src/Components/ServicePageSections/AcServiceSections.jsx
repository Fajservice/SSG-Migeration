"use client";

import { createElement, lazy, memo, Suspense } from "react";

export { default as AboutHeroSection } from "./AboutHeroSection";
export { default as PageMetadata } from "./PageMetadata";
export { default as useBookingRequest } from "./useBookingRequest";

function section(factory) {
  const Component = lazy(factory);
  return memo(function AcSection(props) {
    return createElement(Suspense, { fallback: null }, createElement(Component, props));
  });
}

export const AccordionSection = section(() => import("./AccordionSection"));
export const ActionCardsSection = section(() => import("./ActionCardsSection"));
export const BeforeAfterSection = section(() => import("./BeforeAfterSection"));
export const DetailColumnsSection = section(() => import("./DetailColumnsSection"));
export const EmbeddedVideoSection = section(() => import("./EmbeddedVideoSection"));
export const MediaGallerySection = section(() => import("./MediaGallerySection"));
export const ModernBookingSection = section(() => import("./ModernBookingSection"));
export const NumberedGridSection = section(() => import("./NumberedGridSection"));
export const PlanCardsSection = section(() => import("./PlanCardsSection"));
export const PricingCardsSection = section(() => import("./PricingCardsSection"));
export const ResourceCTASection = section(() => import("./ResourceCTASection"));
export const SearchableDirectorySection = section(() => import("./SearchableDirectorySection"));
export const SplitMediaSection = section(() => import("./SplitMediaSection"));
export const TestimonialsSection = section(() => import("./TestimonialsSection"));
const Dialog = section(() => import("./BookingModal"));
export function BookingModal(props) {
  return props.open ? createElement(Dialog, props) : null;
}
