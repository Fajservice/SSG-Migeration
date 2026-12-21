import Script from "next/script";
import { Archivo } from "next/font/google";
import "bootstrap/dist/css/bootstrap-grid.min.css";
import "bootstrap/dist/css/bootstrap-utilities.min.css";
import "../assets/main.css";
import "../assets/custom.css";
import "../assets/typography.css";
import Main from "../Layout/Main";
import { PopupProvider } from "../Components/PopupContext";
import { analytics } from "./analytics";
import organization from "./organization.json";
import { siteOrigin } from "./metadata";
import JsonLd from "../Components/Common/JsonLd";
import ImageConnectionHint from "../Components/Common/ImageConnectionHint";

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
});

export const rootMetadata = {
  metadataBase: new URL(siteOrigin),
  verification: { google: "QZS_szvkl-FWmcT3kcPPBEm0lWzxzU9u4Tu9ZS42nZI" },
  icons: { icon: { url: "/favicon.png", type: "image/png" } },
};

export default function RootShell({ lang = "en", children }) {
  return (
    <html lang={lang} className={archivo.variable}>
      <head>
        <ImageConnectionHint />
      </head>
      <body>
        <JsonLd data={organization} />
        <Script id="faj-analytics" strategy="afterInteractive">{analytics}</Script>
        <PopupProvider>
          <Main>{children}</Main>
        </PopupProvider>
      </body>
    </html>
  );
}
