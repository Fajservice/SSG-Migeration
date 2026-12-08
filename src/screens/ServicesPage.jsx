"use client";

import React, { memo } from "react";


import Breadcrumb from "../Components/Common/BreadCumbServ";
import ServicesHeroBanner from "../Components/ServicesGrid/ServicesHeroBanner";
import ServicesGrid from "../Components/ServicesGrid/ServicesGrid";
import servicesPageData from "../data/servicesPageData";
import CalloutSection from "../Components/CalloutSection/CalloutSection";
import { calloutSectionData } from "../Components/CalloutSection/calloutSectionData";

function ServicesPage({
  URL = servicesPageData.seo.url,
  Image = servicesPageData.seo.image,
}) {
  
  
  
  
  const metaUrl = String(URL);
  const metaImage = String(Image);

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "FAJ Technical Services L.L.C",
    "image": metaImage,
    "url": metaUrl,
    "telephone": "+971 50 746 4712",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": servicesPageData.seo.rating.ratingValue,
      "reviewCount": servicesPageData.seo.rating.reviewCount,
      "bestRating": "5",
    },
    "areaServed": [
      { "@type": "City", "name": "Dubai" },
      { "@type": "City", "name": "Sharjah" },
      { "@type": "City", "name": "Abu Dhabi" },
    ],
  };

  return (
    <>
      <>
<script type="application/ld+json">{JSON.stringify(schema)}</script>
</>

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
