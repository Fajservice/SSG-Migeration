import BlogDetails from "../Components/BlogDetails/BlogDetails";
import BlogArticleHeader from "../Components/BlogDetails/BlogArticleHeader";
import Breadcrumb from "../Components/Common/BreadCumb";

export default function BlogDetailsPage({ post, posts }) {
  return (
    <main>
      <BlogArticleHeader post={post} />
      <Breadcrumb />
      <BlogDetails blogPost={post} allPosts={posts} />
    </main>
  );
}
