
import PageHero from "../Components/PageHero/PageHero";
import Breadcrumb from "../Components/Common/BreadCumb";
import CorePrinciples from "../Components/CorePrinciples/CorePrinciples";
import CalloutSection from "../Components/CalloutSection/CalloutSection";
import { ourHistoryCorePrinciplesData } from "../data/corePrinciplesData";
import { calloutSectionData } from "../Components/CalloutSection/calloutSectionData";

const OurHistoryPage = () => {
  return (
    <>

      <PageHero
        eyebrow="Our Journey"
        title="Our History"
        minHeight="clamp(300px, 31vw, 400px)"
        backgroundImage={{
          id: "new-about-page-images/our-history-hero",
          src: "/img/new-about-page-images/our-history-hero.webp",
          alt: "FAJ team and technical services operations",
          width: 1920,
          height: 700,
        }}
        overlay={0.82}
      />

      <Breadcrumb />

      <CorePrinciples {...ourHistoryCorePrinciplesData} />

      <CalloutSection {...calloutSectionData} />
    </>
  );
};

export default OurHistoryPage;