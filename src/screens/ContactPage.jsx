import BreadCumb from "../Components/Common/BreadCumb";

import PageHero from "../Components/PageHero/PageHero";
import ContactBooking from "../Components/ContactBooking/ContactBooking";
import FaqAccordion from "../Components/FaqAccordion/FaqAccordion";
import ContactMap from "../Components/ContactMap/ContactMap";
import CalloutSection from "../Components/CalloutSection/CalloutSection";
import { calloutContactSectionData } from "../Components/CalloutSection/calloutSectionData";

const ContactPage = ({}) => {
	// For SEO
	
	
	
	
	
	

	return (
		<>
			<div>
				<PageHero
					eyebrow="Get In Touch"
					title="Contact Us"
					minHeight="clamp(300px, 31vw, 400px)"
					backgroundImage={{
						id: "new-contact-page-images/contact-page-hero",
						src: "/img/new-contact-page-images/contact-page-hero.webp",
						alt: "FAJ team and technical services operations",
						width: 1920,
						height: 700,
					}}
					overlay={0.82}
				/>

				<BreadCumb bgImg="img/page_heading_1.avif" Title="Contact"></BreadCumb>

				<ContactBooking />

				<FaqAccordion />

				<ContactMap />

				<CalloutSection {...calloutContactSectionData} />
			</div>
		</>
	);
};

export default ContactPage;
