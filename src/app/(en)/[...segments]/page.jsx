import { catalogPage, catalogParams, catalogMetadata } from "@/site/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => catalogParams("");
export const generateMetadata = ({ params }) => catalogMetadata(params);

export default function Page({ params }) {
  return catalogPage(params);
}
