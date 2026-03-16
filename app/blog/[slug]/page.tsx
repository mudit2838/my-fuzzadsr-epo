import { blogPosts } from "../../lib/blog-data";
import { notFound } from "next/navigation";
import BlogPostClient from "./BlogPostClient";

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return <BlogPostClient post={post} />;
}