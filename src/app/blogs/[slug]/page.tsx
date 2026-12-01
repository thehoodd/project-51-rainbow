import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticlePage from "@/app/components/blogs/BlogArticlePage";
import { blogPosts } from "@/app/content/blog-data";

interface BlogArticleRouteProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticleRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((blogPost) => blogPost.slug === slug);

  if (!post) {
    return {
      title: "Story Not Found | 51 Rainbow",
    };
  }

  return {
    title: `${post.title} | 51 Rainbow`,
    description: post.excerpt,
  };
}

export default async function BlogArticleRoute({
  params,
}: BlogArticleRouteProps) {
  const { slug } = await params;
  const post = blogPosts.find((blogPost) => blogPost.slug === slug);

  if (!post) {
    notFound();
  }

  return <BlogArticlePage post={post} />;
}
