
import Breadcrumb from "../../Components/Common/BreadCumb";
import PageHero from "../../Components/PageHero/PageHero";
import CareerOpenings from "../../Components/Career/CareerOpenings";
import { careerJobs, careerPageData } from "../../data/careerJobsData";
import "./css/career.css";

const Career = () => {
  const title = "Careers at FAJ Technical Services | Jobs in Dubai";

  return (
    <>

      <PageHero
        eyebrow={careerPageData.eyebrow}
        title={careerPageData.title}
        minHeight="clamp(300px, 31vw, 400px)"
        backgroundImage={{
					id: "careers-new-design-images/careers-hero",
					src: "/img/careers-new-design-images/careers-hero.webp",
					alt: "FAJ team and technical services operations",
					width: 1920,
					height: 700,
				}}
        overlay={0.82}
      />
      <Breadcrumb />
      <CareerOpenings jobs={careerJobs} content={careerPageData} />
    </>
  );
};

export default Career;