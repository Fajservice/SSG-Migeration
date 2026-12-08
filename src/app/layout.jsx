import Script from "next/script";
import "bootstrap/dist/css/bootstrap-grid.min.css";
import "bootstrap/dist/css/bootstrap-utilities.min.css";
import "../assets/main.css";
import "../assets/custom.css";
import Main from "../Layout/Main";
import { PopupProvider } from "../Components/PopupContext";
import { analytics } from "../site/analytics";
import organization from "../site/organization.json";
import { siteOrigin } from "../site/metadata";
import { serializeJsonLd } from "../utils/serializeJsonLd";

export const metadata = {
  metadataBase: new URL(siteOrigin),
  verification: { google: "QZS_szvkl-FWmcT3kcPPBEm0lWzxzU9u4Tu9ZS42nZI" },
  icons: { icon: { url: "/favicon.png", type: "image/png" } },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://imagedelivery.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(organization) }} />
        <Script id="faj-analytics" strategy="afterInteractive">{analytics}</Script>
        <PopupProvider>
          <Main>{children}</Main>
        </PopupProvider>
      </body>
    </html>
  );
}
