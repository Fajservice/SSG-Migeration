import legacyMetadata from "./legacy-metadata.json";
import { metadataLoaders } from "./metadata-loaders";

export const siteOrigin = "https://www.fajservices.ae";
const defaultSocialImage = "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/new-homepage-design-images/hero-image-desktop/full";

function image(url, alt) {
  const resolved = url && !url.startsWith("function ") ? url : defaultSocialImage;
  return [{ url: resolved, ...(alt && { alt }) }];
}

export function toMetadata(tags) {
  const {
    title, description, keywords, author, robots, canonical, language,
    "og:type": type,
    "og:locale": locale,
    "og:title": ogTitle,
    "og:description": ogDescription,
    "og:url": url,
    "og:image": ogImage,
    "og:image:alt": ogImageAlt,
    "og:site_name": siteName,
    "twitter:card": card,
    "twitter:site": twitterSite,
    "twitter:title": twitterTitle,
    "twitter:description": twitterDescription,
    "twitter:image": twitterImage,
    "twitter:image:alt": twitterImageAlt,
  } = tags;
  const pageLanguage = language === "ar" || /[\u0600-\u06ff]/.test(decodeURI(canonical || url || "")) ? "ar" : "en";
  const hreflang = pageLanguage === "ar" ? "ar-AE" : "en-AE";

  return {
    title, description, keywords, robots,
    authors: author ? [{ name: author }] : undefined,
    alternates: canonical ? { canonical, languages: { [hreflang]: canonical, "x-default": canonical } } : undefined,
    openGraph: {
      type: type || "website", locale: pageLanguage === "ar" ? "ar_AE" : locale || "en_US", siteName,
      title: ogTitle || title, description: ogDescription || description, url: url || canonical,
      images: image(ogImage, ogImageAlt),
    },
    twitter: {
      card: card || "summary_large_image", site: twitterSite || "@FAJTechnical",
      title: twitterTitle || title, description: twitterDescription || description,
      images: image(twitterImage, twitterImageAlt),
    },
    other: language ? { language } : undefined,
  };
}

export async function getPageMetadata(path) {
  const loadMetadata = metadataLoaders[path];
  if (loadMetadata) {
    const { default: data } = await loadMetadata();
    const seo = data.seo || data.seoData;

    return toMetadata({
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords,
      author: seo.author,
      robots: seo.robots || "index, follow",
      canonical: seo.url || seo.canonical || siteOrigin + path,
      "og:type": "website",
      "og:title": seo.title,
      "og:description": seo.description,
      "og:url": seo.url || seo.canonical,
      "og:image": seo.image || seo.openGraph?.image,
      "twitter:card": "summary_large_image",
      "twitter:title": seo.title,
      "twitter:description": seo.description,
      "twitter:image": seo.image || seo.openGraph?.image,
    });
  }
  return toMetadata({ ...legacyMetadata[path], canonical: legacyMetadata[path]?.canonical || siteOrigin + path });
}
