
import Breadcrumb from "../Components/Common/BreadCumb";
import PageHero from "../Components/PageHero/PageHero";
import ContentImageSplit from "../Components/ContentImageSplit/ContentImageSplit";
import whoWeAreStoryData from "../data/whoWeAreData";
import ImpactStats from "../Components/ImpactStats/ImpactStats";
import whoWeAreStatsData from "../data/whoWeAreStatsData";
import ValueCards from "../Components/ValueCards/ValueCards";
import whoWeAreValuesData from "../data/whoWeAreValuesData";
import React from "react";
import CalloutSection from "../Components/CalloutSection/CalloutSection";
import { calloutSectionData } from "../Components/CalloutSection/calloutSectionData";

const WhoWeArePage = () => {
  return (
    <>

      <PageHero
        eyebrow="About Us"
        title="Who We Are"
        minHeight="clamp(300px, 31vw, 400px)"
        backgroundImage={{
          id: "about_img_1",
          src: "",
          alt: "FAJ Technical Services team at work",
          width: 1920,
          height: 700,
        }}
        overlay={0.8}
      />

      <Breadcrumb />

      <ContentImageSplit 
        {...whoWeAreStoryData}
        imageHeight="clamp(500px, 60vw, 780px)"
      />

      <ImpactStats {...whoWeAreStatsData} />

      <ValueCards {...whoWeAreValuesData} />

      <CalloutSection {...calloutSectionData} />
    </>
  );
};

export default WhoWeArePage;