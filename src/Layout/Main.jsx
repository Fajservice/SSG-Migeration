"use client";

import { usePathname } from "next/navigation";

import ClassicHeader from "../Components/Header/ClassicHeader";
import Footer from "../Components/Footer/Footer";
import ContactSidebar from "../Components/ContactSidebar/ContactSidebar";

export default function Main({ children }) {
  const pathname = usePathname();
  const isNearMe = /^\/dubai\/(?:near-me|ac-repair-near-me|refrigerator-repair-near-me|washing-machine-repair-near-me)\/?$/.test(pathname);

  const usesReactTypography = isNearMe || pathname === "/services/home-appliances-repair/air-purifier-and-humidifier/" || pathname === "/services/home-appliances-repair/garment-steamer/";

  return (
    <div className={`main-page-area main-page-area--standard-header main-page-area--title-case${usesReactTypography ? "" : " main-page-area--type-system"}`}>
      <ClassicHeader />
      <div className="page-content-loader" style={{ minHeight: "calc(100vh - 80px)" }}>
        {children}
      </div>
      <Footer />
      <ContactSidebar />
    </div>
  );
}
