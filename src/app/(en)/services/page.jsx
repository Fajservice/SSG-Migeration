import PageStructuredData from "@/site/PageStructuredData";
import ServicesPage from "@/screens/ServicesPage";
import { getPageMetadata } from "@/site/metadata";

export const generateMetadata = () => getPageMetadata("/services/");
export default function Page() {
  return <><PageStructuredData path="/services/" /><ServicesPage /></>;
}
