"use client";

import { memo } from "react";


import Breadcrumb from "../Components/Common/BreadCumbServ";
import ServicesHeroBanner from "../Components/ServicesGrid/ServicesHeroBanner";
import ServicesGrid from "../Components/ServicesGrid/ServicesGrid";
import servicesPageData from "../data/servicesPageData";
import CalloutSection from "../Components/CalloutSection/CalloutSection";
import { calloutSectionData } from "../Components/CalloutSection/calloutSectionData";

function ServicesPage() {
  return (
    <>

      <main className="services-hub-page">
        {/* Figma Hero Banner */}
        <ServicesHeroBanner
          title={servicesPageData.hero.title}
          bgImage={servicesPageData.hero.bgImage}
          mobileBgImage={servicesPageData.hero.mobileBgImage}
        />

        {/* Breadcrumb Navigation */}
        <Breadcrumb />

        {/* 15 Service Cards Directory Grid */}
        <ServicesGrid
          intro={servicesPageData.intro}
          services={servicesPageData.services}
        />

        {/* Bottom Callout Section */}
        <CalloutSection {...calloutSectionData} />
      </main>
    </>
  );
}

export default memo(ServicesPage);
