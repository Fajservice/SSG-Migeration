import AcServiceInDubai from "@/screens/AcServiceInDubai";
import { getPageMetadata } from "@/site/metadata";

export const generateMetadata = () => getPageMetadata("/services/air-conditioning-repair/ac-service/");

export default function AcServicePage() {
  return <AcServiceInDubai />;
}
