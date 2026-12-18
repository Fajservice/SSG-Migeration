"use client";

import { memo } from "react";


import HomeHero from "../Components/Hero/HomeHero";
import AboutCompany from "../Components/AboutCompany/AboutCompany";
import PremiumServices from "../Components/PremiumServices/PremiumServices";
import ServiceContractCard from "../Components/ServiceContractCard/ServiceContractCard";
import {
	annualMaintenanceData,
	refrigerationServicesData,
	kitchenEquipmentData,
	coffeeMachinesData,
} from "../Components/ServiceContractCard/serviceContractsData";
import CorePrinciples from "../Components/CorePrinciples/CorePrinciples";
import { homeCorePrinciplesData } from "../data/corePrinciplesData";
import TradingSection from "../Components/TradingSection/TradingSection";
import { tradingSectionData } from "../Components/TradingSection/tradingSectionData";
import NewsUpdates from "../Components/NewsUpdates/NewsUpdates";
import { newsUpdatesData } from "../Components/NewsUpdates/newsUpdatesData";
import ClientTestimonials from "../Components/ClientTestimonials/ClientTestimonials";
import { clientTestimonialsData } from "../Components/ClientTestimonials/clientTestimonialsData";
import CalloutSection from "../Components/CalloutSection/CalloutSection";
import { calloutSectionData } from "../Components/CalloutSection/calloutSectionData";



const Home = () => {
	

	return (
		<>

			<main className="homepage">
				<HomeHero />

				<AboutCompany
					eyebrow="About Our Company"
					title="Speedy Services."
					highlightedTitle="Quality Results."
					description="FAJ Technical Services L.L.C has delivered trusted repair, maintenance, and installation solutions across Dubai since 2010. Our experienced technicians provide dependable support for homes and commercial properties."
					imageSrc="/img/home-speedy-services.webp"
					imageAlt="FAJ Technical Services maintenance team serving residential and commercial properties in Dubai"
					imageWidth={1200}
					imageHeight={1500}
					imagePosition="center center"
					experienceValue="16+"
					experienceTitle="Years"
					experienceLabel="Experience"
					ctaLabel="Discover More"
					ctaTo="/who-we-are/"
				/>

				<PremiumServices />

				<ServiceContractCard
					{...annualMaintenanceData}
					contentWidth={55}
				/>

				<ServiceContractCard
					{...refrigerationServicesData}
					contentWidth={55}
				/>

				<ServiceContractCard
					{...kitchenEquipmentData}
					contentWidth={55}
				/>

				<ServiceContractCard
					{...coffeeMachinesData}
					contentWidth={55}
				/>

				<CorePrinciples {...homeCorePrinciplesData} />

				<TradingSection
					{...tradingSectionData}
				/>

				<NewsUpdates
					{...newsUpdatesData}
				/>

				<ClientTestimonials
					{...clientTestimonialsData}
				/>

				<CalloutSection
					{...calloutSectionData}
				/>
			</main>
		</>
	);
};

export default memo(Home);