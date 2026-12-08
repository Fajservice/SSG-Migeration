import posts from "../../public/data/blog.json";

export const blogPosts = posts;
export const blogPostSummaries = posts.map(({
  id, slug, title, img, date, blogcat, admin, comments, readtime, shortdesc,
}) => ({ id, slug, title, img, date, blogcat, admin, comments, readtime, shortdesc }));

export function getBlogPost(slug) {
  return posts.find(post => post.slug === slug);
}
