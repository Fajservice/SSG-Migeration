import { notFound } from "next/navigation";
import { careerJobs, getCareerJobBySlug } from "@/data/careerJobsData";
import JobDetails from "@/screens/Career/JobDetails";
import { siteOrigin, toMetadata } from "@/site/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return careerJobs.map(({ slug }) => ({ jobSlug: slug }));
}

async function jobForParams(params) {
  const { jobSlug } = await params;
  const job = getCareerJobBySlug(jobSlug);
  if (!job) notFound();
  return job;
}

export async function generateMetadata({ params }) {
  const job = await jobForParams(params);
  const title = job.title + " Job in Dubai | FAJ Careers";
  const description = job.summary;
  const canonical = siteOrigin + "/career/" + job.slug + "/";

  return toMetadata({
    title, description, canonical,
    author: "FAJ Technical Services L.L.C",
    robots: "index, follow",
    "og:type": "website",
    "og:locale": "en_US",
    "og:title": title,
    "og:description": description,
    "og:url": canonical,
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
  });
}

export default async function CareerDetailPage({ params }) {
  return <JobDetails job={await jobForParams(params)} />;
}
