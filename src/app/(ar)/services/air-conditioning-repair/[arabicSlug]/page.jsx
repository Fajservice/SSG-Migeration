import { notFound } from "next/navigation";
import PageStructuredData from "@/site/PageStructuredData";
import AcServiceInDubaiArabic from "@/screens/AcServiceInDubaiArabic";
import { getPageMetadata } from "@/site/metadata";

const ARABIC_SLUG = "تصليح-مكيفات-الهواء-خدمة-وصيانة-دبي";
const ARABIC_PATH = `/services/air-conditioning-repair/${ARABIC_SLUG}/`;

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ arabicSlug: ARABIC_SLUG }];
}

async function assertArabicSlug(params) {
  const { arabicSlug } = await params;
  if (decodeURIComponent(arabicSlug) !== ARABIC_SLUG) notFound();
}

export async function generateMetadata({ params }) {
  await assertArabicSlug(params);
  return getPageMetadata(ARABIC_PATH);
}

export default async function Page({ params }) {
  await assertArabicSlug(params);
  return (
    <>
      <PageStructuredData path={ARABIC_PATH} />
      <AcServiceInDubaiArabic />
    </>
  );
}
