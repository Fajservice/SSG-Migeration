import legacyMetadata from "./legacy-metadata.json";
import { metadataLoaders } from "./metadata-loaders";

export const siteOrigin = "https://www.fajservices.ae";

function image(url, alt) {
  if (!url || url.startsWith("function ")) return undefined;
  return [{ url, ...(alt && { alt }) }];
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
    "twitter:title": twitterTitle,
    "twitter:description": twitterDescription,
    "twitter:image": twitterImage,
    "twitter:image:alt": twitterImageAlt,
  } = tags;

  return {
    title, description, keywords, robots,
    authors: author ? [{ name: author }] : undefined,
    alternates: canonical ? { canonical } : undefined,
    openGraph: type ? {
      type, locale, siteName, title: ogTitle, description: ogDescription, url,
      images: image(ogImage, ogImageAlt),
    } : undefined,
    twitter: card ? {
      card, title: twitterTitle, description: twitterDescription,
      images: image(twitterImage, twitterImageAlt),
    } : undefined,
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
      canonical: seo.url || seo.canonical,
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
  return toMetadata(legacyMetadata[path] ?? {});
}
