"use client";

import { ReactHeadingProvider } from "../../Components/ServicePageSections/PageHeadingContext";
import BreadCumb from "../../Components/Common/BreadCumb";
import {
  AboutHeroSection,
  AccordionSection,
  ActionCardsSection,
  BookingModal,
  ModernBookingSection,
  NumberedGridSection,
  PageMetadata,
  SearchableDirectorySection,
  SplitMediaSection,
  TestimonialsSection,
  TwoColumnInfoSection,
  useBookingRequest,
} from "../../Components/ServicePageSections";
import "../../Components/ServicePageSections/ServicePageSections.css";
import "../../Components/ServicePageSections/ReferencePageStyles.css";
import pageData from "../../data/servicePages/dubai/nearMe/index.js";

export default function NearMe() {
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

        <SearchableDirectorySection
          content={pageData.categories}
          variant="compact"
          columns="three"
          tone="soft"
        />

        <SplitMediaSection
          content={pageData.serviceCenters}
          contact={pageData.contact}
          showCta={true}
          cta={whatsappCta}
          imageSide="right"
          tone="white"
        />

        <ActionCardsSection
          content={pageData.serviceCentersCards}
          columns="three"
          tone="soft"
        />

        <SplitMediaSection
          content={pageData.commonIssuesIntro}
          contact={pageData.contact}
          imageSide="left"
          tone="white"
        />

        <TwoColumnInfoSection
          content={pageData.commonIssuesCards}
          columns="three"
          tone="soft"
        />

        <SearchableDirectorySection
          content={pageData.acBrands}
          variant="compact"
          tone="white"
        />

        <SearchableDirectorySection
          content={pageData.applianceBrands}
          variant="compact"
          tone="soft"
        />

        <NumberedGridSection
          content={pageData.howItWorks}
          contact={pageData.contact}
          columns="three"
          tone="white"
        />

        <TwoColumnInfoSection
          content={pageData.detailedGuide}
          tone="soft"
        />

        <ActionCardsSection
          content={pageData.whyChooseUs}
          columns="three"
          tone="white"
        />

        <TestimonialsSection
          content={pageData.testimonials}
          tone="soft"
        />

        <AccordionSection
          content={pageData.faqs}
          tone="white"
        />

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
