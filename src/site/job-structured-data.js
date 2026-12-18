import schemaDetails from "./schema-details.json";
import { schemaDate } from "../utils/schemaDates";
import { ORG_ID } from "../utils/schemaBuilders";

const escapeHtml = value => String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function getJobStructuredData(job) {
  const verified = schemaDetails.jobDates[job.slug] || {};
  const datePosted = schemaDate(verified.datePosted || job.datePosted);
  if (!datePosted) return null;
  const validThrough = schemaDate(verified.validThrough || job.validThrough);
  const employmentType = [];
  if (/full[- ]time|permanent/i.test(job.employmentType)) employmentType.push("FULL_TIME");
  if (/part[- ]time/i.test(job.employmentType)) employmentType.push("PART_TIME");
  if (/contract/i.test(job.employmentType)) employmentType.push("CONTRACTOR");
  const description = `<p>${escapeHtml(job.summary)}</p>` + job.sections.map(section =>
    `<h2>${escapeHtml(section.title)}</h2>` +
    (section.paragraphs || []).map(text => `<p>${escapeHtml(text)}</p>`).join("") +
    (section.items?.length ? `<ul>${section.items.map(text => `<li>${escapeHtml(text)}</li>`).join("")}</ul>` : "") +
    (section.details || []).map(([name, value]) => `<p>${escapeHtml(name)}: ${escapeHtml(value)}</p>`).join("")
  ).join("");
  const url = `https://www.fajservices.ae/career/${job.slug}/`;
  return {
    "@type": "JobPosting",
    "@id": `${url}#job`,
    title: job.title,
    description,
    datePosted,
    ...(validThrough ? { validThrough } : {}),
    ...(employmentType.length ? { employmentType } : {}),
    hiringOrganization: { "@id": ORG_ID },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" } },
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
  };
}
