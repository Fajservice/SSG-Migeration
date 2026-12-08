import { catalogPage, catalogParams, catalogMetadata } from "@/site/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => catalogParams("/services");
export const generateMetadata = ({ params }) => catalogMetadata(params, "/services");

export default function Page({ params }) {
  return catalogPage(params, "/services");
}
