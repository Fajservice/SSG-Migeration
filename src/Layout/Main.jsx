"use client";

import { usePathname } from "next/navigation";
import ClassicHeader from "../Components/Header/ClassicHeader";
import Footer from "../Components/Footer/Footer";
import ContactSidebar from "../Components/ContactSidebar/ContactSidebar";

export default function Main({ children }) {
  const pathname = usePathname();


  return (
    <div className={"main-page-area main-page-area--standard-header" + (pathname === "/" ? "" : " main-page-area--title-case")}>
      <ClassicHeader />
      <div className="page-content-loader" style={{ minHeight: "calc(100vh - 80px)" }}>
        {children}
      </div>
      <Footer />
      <ContactSidebar />
    </div>
  );
}
