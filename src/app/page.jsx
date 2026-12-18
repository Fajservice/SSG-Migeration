import PageStructuredData from "@/site/PageStructuredData";
import Home from "../screens/Home";
import { getPageMetadata } from "../site/metadata";

export const generateMetadata = () => getPageMetadata("/");
export default function Page() {
  return <><PageStructuredData path="/" /><Home /></>;
}
