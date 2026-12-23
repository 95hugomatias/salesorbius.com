import Link from "next/link";
import { getPostBySlug } from "@/data/blog-posts";

const slugs = [
  "prospeccao-b2b-industrias",
  "funil-vendas-industrial",
  "equipe-comercial-industria",
  "metricas-gestao-comercial-industria",
];

export function ArtigosHome() {
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post) => post?.published)
    .map((post) => post!);

  return (
    <section className="bg-white pb-20 md:pb-[140px]" id="artigos">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-bold leading-[1.2] text-navy mb-10 text-center">
          Artigos sobre vendas na indústria
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block border border-navy/10 rounded-2xl p-8 hover:border-navy/30 transition-all duration-300 group"
            >
              <span className="text-xs font-semibold text-navy/40 uppercase tracking-wider">
                {post.category}
              </span>
              <h3 className="text-lg font-bold text-navy mt-2 group-hover:text-navy/70 transition-colors">
                {post.h1}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
