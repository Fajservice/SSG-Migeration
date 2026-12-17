"use client";

import { lazy, Suspense } from "react";
import { ReactHeadingProvider } from "../../Components/ServicePageSections/PageHeadingContext";
import "../../Components/ServicePageSections/ReferencePageStyles.css";
import BreadCumb from "../../Components/Common/BreadCumb";
import {
  AboutHeroSection,
  AccordionSection,
  ActionCardsSection,
  BookingModal,
  ContentCardSection,
  MediaGallerySection,
  ModernBookingSection,
  NumberedGridSection,
  PageMetadata,
  PricingCardsSection,
  SearchableDirectorySection,
  SplitMediaSection,
  TestimonialsSection,
  useBookingRequest,
} from "../../Components/ServicePageSections";
import "../../Components/ServicePageSections/ServicePageSections.css";
import pageData from "../../data/servicePages/garmentSteamer/index.js";

const MaintenanceBenefitsLazy = lazy(() =>
  import("../../Components/MaintenanceBenefits/MaintenanceBenefits")
);
const MaintenanceBenefits = (props) => (
  <Suspense fallback={null}>
    <MaintenanceBenefitsLazy {...props} />
  </Suspense>
);

export default function GarmentSteamerRepair() {
  const {
    modalOpen,
    selectedItem,
    openBooking,
    closeBooking,
    bookingState,
  } = useBookingRequest({
    content: pageData.booking,
    contact: pageData.contact,
  });

  return (
    <ReactHeadingProvider>
      <PageMetadata
        seo={pageData.seo}
        contact={pageData.contact}
        faqItems={pageData.faqs.items}
      />

      <main className="service-landing service-landing--react-reference">
        {/* 1. Hero */}
        <AboutHeroSection
          content={pageData.hero}
          contact={pageData.contact}
          buttonStyle="classic"
          contentWidth={pageData.hero.contentWidth || "52%"}
          showPhone={false}
          showCall={false}
          showWhatsapp={true}
          tone="white"
        />

        {/* 2. Breadcrumbs */}
        <BreadCumb />

        {/* 3. Price Cards */}
        <PricingCardsSection
          content={pageData.pricing}
          onAction={openBooking}
          tone="soft"
        />

        {/* 4. Why Choose Us */}
        <SplitMediaSection
          content={pageData.whyChooseUs}
          contact={pageData.contact}
          showCta={true}
          imageSide="right"
          tone="white"
        />

        {/* 5. Common Problems */}
        <NumberedGridSection
          content={pageData.commonProblems}
          contact={pageData.contact}
          columns="four"
          tone="soft"
        />

        {/* Process */}
        <NumberedGridSection
          content={pageData.process}
          contact={pageData.contact}
          variant="timeline"
          onAction={openBooking}
          tone="dark"
        />

        {/* 6. Benefits */}
        <MaintenanceBenefits
          {...pageData.benefits}
          showCta={true}
          contact={pageData.contact}
          tone="white"
        />

        {/* Brands We Deal With */}
        <SearchableDirectorySection
          content={pageData.brands}
          variant="compact"
          columns="three"
          tone="soft"
        />

        {/* 7. Terms and Conditions */}
        <ContentCardSection
          content={pageData.terms}
          tone="white"
        />

        {/* 8. FAQ */}
        <AccordionSection
          content={pageData.faqs}
          tone="soft"
        />

        {/* 9. Testimonials */}
        <TestimonialsSection
          content={pageData.testimonials}
          tone="white"
        />

        {/* Gallery */}
        <MediaGallerySection
          content={pageData.gallery}
          tone="soft"
        />

        {/* 10. Blogs */}
        <ActionCardsSection
          content={pageData.blogs}
          columns="three"
          tone="white"
        />

        {/* 11. Booking Form (Last) */}
        <ModernBookingSection
          content={pageData.booking}
          bookingState={bookingState}
          tone="soft"
        />
      </main>

      <BookingModal
        content={pageData.booking}
        open={modalOpen}
        onClose={closeBooking}
        selectedItem={selectedItem}
        bookingState={bookingState}
      />
    </ReactHeadingProvider>
  );
}
