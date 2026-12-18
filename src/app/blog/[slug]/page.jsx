import JsonLd from "@/Components/Common/JsonLd";
import { getBlogStructuredData } from "@/site/structured-data";
import { notFound } from "next/navigation";
import BlogDetailsPage from "@/screens/BlogDetailsPage";
import { toMetadata, siteOrigin } from "@/site/metadata";
import { blogPosts, blogPostSummaries, getBlogPost } from "@/site/blog-posts";
import { getCloudflareImageUrl } from "@/utils/cloudflareImages";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

async function postForParams(params) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }) {
  const post = await postForParams(params);
  const title = post.metatitle || post.title;
  const description = post.metadesc || "";
  const canonical = siteOrigin + "/blog/" + post.slug + "/";
  const image = getCloudflareImageUrl(post.img, "large");

  return toMetadata({
    title, description, canonical,
    author: "FAJ Technical Services L.L.C.",
    robots: "index, follow",
    "og:type": "article",
    "og:locale": "en_US",
    "og:title": title,
    "og:description": description,
    "og:url": canonical,
    "og:image": image,
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": image,
  });
}

export default async function BlogPostPage({ params }) {
  const post = await postForParams(params);
  return <><JsonLd data={getBlogStructuredData(post, getCloudflareImageUrl(post.img, "large"))} /><BlogDetailsPage post={post} posts={blogPostSummaries.slice(0, 5)} /></>;
}
