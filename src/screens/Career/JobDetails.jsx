
import { toTitleCase } from "../../utils/titleCase";

import Link from "next/link";
import Breadcrumb from "../../Components/Common/BreadCumb";
import PageHero from "../../Components/PageHero/PageHero";
import { CareerIcon } from "../../Components/Career/CareerIcons";
import JobDescription from "../../Components/Career/JobDescription";
import WhatsAppApplicationForm from "../../Components/Career/WhatsAppApplicationForm";
import "./css/career.css";

const JobDetails = ({ job }) => {
  const canonical = `https://www.fajservices.ae/career/${job.slug}/`;

  const jobPostingSchema = job.datePosted
    ? {
        "@context": "https://schema.org",
        "@type": "JobPosting",
        title: job.title,
        description: job.summary,
        datePosted: job.datePosted,
        ...(job.validThrough ? { validThrough: job.validThrough } : {}),
        employmentType: job.employmentType,
        hiringOrganization: {
          "@type": "Organization",
          name: "FAJ Technical Services L.L.C",
          sameAs: "https://www.fajservices.ae/",
        },
        jobLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Dubai",
            addressCountry: "AE",
          },
        },
        url: canonical,
      }
    : null;

  return (
    <>
      <>
{jobPostingSchema && (
          <script type="application/ld+json">
            {JSON.stringify(jobPostingSchema)}
          </script>
        )}
</>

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
