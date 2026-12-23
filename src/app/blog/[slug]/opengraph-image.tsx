import { notFound } from "next/navigation";
import { getAllSlugs, getPostBySlug } from "@/data/blog-posts";
import { ogSize, renderOgImage } from "@/lib/og-image";

export const alt = "Artigo do blog da Salesorbius";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post?.published) notFound();

  return renderOgImage({ label: post.category, title: post.h1 });
}
