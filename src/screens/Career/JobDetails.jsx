
import { toTitleCase } from "../../utils/titleCase";
import JsonLd from "../../Components/Common/JsonLd";
import { buildSimplePageSchema } from "../../utils/schemaBuilders";
import { getJobStructuredData } from "../../site/job-structured-data";

import Link from "next/link";
import Breadcrumb from "../../Components/Common/BreadCumb";
import PageHero from "../../Components/PageHero/PageHero";
import { CareerIcon } from "../../Components/Career/CareerIcons";
import JobDescription from "../../Components/Career/JobDescription";
import WhatsAppApplicationForm from "../../Components/Career/WhatsAppApplicationForm";
import "./css/career.css";

const JobDetails = ({ job }) => {
  const canonical = `https://www.fajservices.ae/career/${job.slug}/`;

  const jobPostingSchema = getJobStructuredData(job);
  const schema = buildSimplePageSchema({
    seo: {
      title: job.title + " Job in Dubai | FAJ Careers",
      description: job.summary,
      url: canonical,
      breadcrumbs: [
        { name: "Home", url: "https://www.fajservices.ae/" },
        { name: "Careers", url: "https://www.fajservices.ae/career/" },
        { name: job.title, url: canonical },
      ],
    },
  });
  if (jobPostingSchema) {
    schema["@graph"].push(jobPostingSchema);
    schema["@graph"][0].mainEntity = { "@id": jobPostingSchema["@id"] };
  }

  return (
    <>
      <JsonLd data={schema} />

      <PageHero
        eyebrow={job.department}
        title={job.title}
        description={job.summary}
        minHeight="clamp(330px, 34vw, 440px)"
        backgroundImage={job.heroImage}
        overlay={0.86}
      />
      <Breadcrumb />

      <main className="career-job-detail">
        <div className="container">
          <Link className="career-job-detail__back" href="/career/" prefetch={false}>
            <CareerIcon name="back" size={17} />
            Back to all positions
          </Link>

          <header className="career-job-detail__summary career-reveal">
            <div>
              <p className="career-eyebrow">Current Opportunity</p>
              <h2>{toTitleCase(job.title)}</h2>
            </div>
            <div className="career-job-detail__badges" aria-label="Job information">
              <span>{job.employmentType}</span>
              <span>{job.location}</span>
              <span>{job.experience}</span>
              <span>{job.salary}</span>
            </div>
          </header>

          <div className="career-job-detail__layout">
            <JobDescription sections={job.sections} />
            <div className="career-job-detail__sidebar">
              <WhatsAppApplicationForm job={job} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default JobDetails;
