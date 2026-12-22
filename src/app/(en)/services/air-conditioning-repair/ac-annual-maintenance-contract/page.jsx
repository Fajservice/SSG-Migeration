import PageStructuredData from "@/site/PageStructuredData";
import AcAnnualMaintenanceContract from "@/screens/AcAnnualMaintenanceContract";
import { getPageMetadata } from "@/site/metadata";

const path = "/services/air-conditioning-repair/ac-annual-maintenance-contract/";

export const generateMetadata = () => getPageMetadata(path);

export default function AcAnnualMaintenanceContractPage() {
  return (
    <>
      <PageStructuredData path={path} />
      <AcAnnualMaintenanceContract />
    </>
  );
}
