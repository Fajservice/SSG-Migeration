"use client";



import BreadCumb from "../../../Common/BreadCumb";

import {
  AboutHeroSection,
  AccordionSection,
  ActionCardsSection,
  ContentGridSection,
  FeatureDetailSection,
  PricingTableSection,
  ProblemSolutionSection,
  ProcessCardsSection,
  SearchableDirectorySection,
  TwoColumnInfoSection,
  BookingModal,
  ModernBookingSection,
  useBookingRequest,
} from "../../../ServicePageSections";

import "../../../ServicePageSections/ServicePageSections.css";

import pageData from "../../../../data/servicePages/locations/ac/coverageArea";

const CoverageArea = ({}) => {
  const {
    modalOpen,
    selectedItem,
    openBooking,
    closeBooking,
    bookingState,
  } = useBookingRequest({
    content: pageData.bookingData,
    contact: pageData.contactData,
  });











  return (
    <>

      <main className="service-landing">
        <AboutHeroSection
          content={pageData.heroData}
          contact={pageData.contactData}
          buttonStyle="classic"
          contentWidth={pageData.heroData.contentWidth || "52%"}
          showPhone={false}
          showCall={false}
          showWhatsapp={true}
          tone="white"
        />

        <BreadCumb />

        <TwoColumnInfoSection
          content={pageData.coverageIntroData}
          tone="soft"
        />

        <ProcessCardsSection
          content={pageData.processData}
        />

        <ProblemSolutionSection
          content={pageData.commonIssuesData}
        />

        <ContentGridSection
          content={pageData.benefitsData}
          tone="soft"
        />

        <FeatureDetailSection
          content={pageData.inspectionData}
        />

        <PricingTableSection
          content={pageData.pricingData}
        />

        <SearchableDirectorySection
          content={pageData.serviceAreasData}
          tone="soft"
          columns="three"
        />

        <ActionCardsSection
          content={pageData.testimonialsData}
          tone="white"
          columns="three"
          slider
          autoplay
          loop
        />

        <ActionCardsSection
          content={pageData.blogData}
          tone="soft"
          columns="three"
        />

        <AccordionSection
          content={pageData.faqsData}
          contact={pageData.contactData}
          tone="white"
        />

        <ModernBookingSection
          content={pageData.bookingData}
          bookingState={bookingState}
          onBookNow={openBooking}
          tone="soft"
        />

        <BookingModal
          isOpen={modalOpen}
          onClose={closeBooking}
          item={selectedItem}
          content={pageData.bookingData}
          contact={pageData.contactData}
        />
      </main>
    </>
  );
};

export default CoverageArea;
