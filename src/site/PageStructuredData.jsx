import JsonLd from "../Components/Common/JsonLd";
import { getPageStructuredData } from "./structured-data";

export default async function PageStructuredData({ path }) {
  return <JsonLd data={await getPageStructuredData(path)} />;
}
