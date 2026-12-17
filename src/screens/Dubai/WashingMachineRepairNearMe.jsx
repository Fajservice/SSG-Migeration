"use client";

import { ReactHeadingProvider } from "../../Components/ServicePageSections/PageHeadingContext";
import BreadCumb from "../../Components/Common/BreadCumb";
import {
  AboutHeroSection,
  AccordionSection,
  ActionCardsSection,
  BookingModal,
  ContentCardSection,
  EmbeddedVideoSection,
  ModernBookingSection,
  PageMetadata,
  PlanCardsSection,
  SearchableDirectorySection,
  SplitMediaSection,
  TestimonialsSection,
  useBookingRequest,
} from "../../Components/ServicePageSections";
import "../../Components/ServicePageSections/ServicePageSections.css";
import "../../Components/ServicePageSections/ReferencePageStyles.css";
import pageData from "../../data/servicePages/dubai/washingMachineRepairNearMe/index.js";

export default function WashingMachineRepairNearMe() {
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

  const whatsappCta = {
    whatsapp: `https://api.whatsapp.com/send?phone=+${pageData.contact.whatsapp}&text=Hello`,
  };

  return (
    <ReactHeadingProvider>
      <PageMetadata
        seo={pageData.seo}
        contact={pageData.contact}
        faqItems={pageData.faqs.items}
      />

      <main className="service-landing service-landing--dubai-near-me service-landing--react-reference">
        <AboutHeroSection
          content={pageData.hero}
          contact={pageData.contact}
          onPrimaryAction={openBooking}
          contentWidth={pageData.hero.contentWidth || "52%"}
          tone="white"
        />

        <BreadCumb />

        <SplitMediaSection
          content={pageData.serviceOverview}
          contact={pageData.contact}
          showCta={true}
          imageSide="right"
          tone="soft"
        />

        <SearchableDirectorySection
          content={pageData.commonProblems}
          variant="compact"
          columns="three"
          tone="white"
        />

        <SplitMediaSection
          content={pageData.fiveReasons}
          contact={pageData.contact}
          showCta={true}
          cta={whatsappCta}
          imageSide="left"
          tone="soft"
        />

        <EmbeddedVideoSection
          content={pageData.videoServices}
          tone="white"
        />

        <ActionCardsSection
          content={pageData.benefits}
          columns="three"
          tone="soft"
        />

        <ActionCardsSection
          content={pageData.whyChooseUs}
          columns="three"
          tone="white"
        />

        <ContentCardSection
          content={pageData.emergencyTerms}
          contact={pageData.contact}
          showCta={true}
          tone="soft"
        />

        <ActionCardsSection
          content={pageData.brands}
          columns="two"
          tone="white"
        />

        <PlanCardsSection
          content={pageData.contracts}
          onAction={openBooking}
          tone="dark"
        />

        <TestimonialsSection
          content={pageData.testimonials}
          tone="white"
        />

        <AccordionSection
          content={pageData.faqs}
          tone="soft"
        />

        <ModernBookingSection
          content={pageData.booking}
          bookingState={bookingState}
          tone="white"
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
