import { servicePage, serviceParams, serviceMetadata } from "@/site/service-catalog";

export const dynamicParams = false;
export const generateStaticParams = serviceParams;
export const generateMetadata = ({ params }) => serviceMetadata(params);

export default function Page({ params }) {
  return servicePage(params);
}
