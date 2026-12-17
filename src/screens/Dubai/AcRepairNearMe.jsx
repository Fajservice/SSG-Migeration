"use client";

import { ReactHeadingProvider } from "../../Components/ServicePageSections/PageHeadingContext";
import BreadCumb from "../../Components/Common/BreadCumb";
import {
  AboutHeroSection,
  AccordionSection,
  ActionCardsSection,
  BookingModal,
  ModernBookingSection,
  PageMetadata,
  PlanCardsSection,
  ResourceCTASection,
  SplitMediaSection,
  TestimonialsSection,
  useBookingRequest,
} from "../../Components/ServicePageSections";
import "../../Components/ServicePageSections/ServicePageSections.css";
import "../../Components/ServicePageSections/ReferencePageStyles.css";
import pageData from "../../data/servicePages/dubai/acRepairNearMe/index.js";

export default function AcRepairNearMe() {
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

        <ResourceCTASection
          content={pageData.repairPrice}
          tone="dark"
        />

        <SplitMediaSection
          content={pageData.understandingAc}
          contact={pageData.contact}
          showCta={true}
          cta={whatsappCta}
          imageSide="left"
          tone="white"
        />

        <ActionCardsSection
          content={pageData.understandingAcCards}
          columns="two"
          tone="soft"
        />

        <ActionCardsSection
          content={pageData.benefits}
          columns="three"
          tone="white"
        />

        <ActionCardsSection
          content={pageData.whyChooseUs}
          columns="three"
          tone="soft"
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
