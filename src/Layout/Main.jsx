"use client";

import ClassicHeader from "../Components/Header/ClassicHeader";
import Footer from "../Components/Footer/Footer";
import ContactSidebar from "../Components/ContactSidebar/ContactSidebar";

export default function Main({ children }) {
  return (
    <div className="main-page-area main-page-area--standard-header main-page-area--title-case main-page-area--type-system">
      <ClassicHeader />
      <div className="page-content-loader" style={{ minHeight: "calc(100vh - 80px)" }}>
        {children}
      </div>
      <Footer />
      <ContactSidebar />
    </div>
  );
}
