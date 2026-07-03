import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from "@/lib/momen";
import { Photo } from "@/components/ui";
import { formatDate } from "@/components/BlogCard";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt?.slice(0, 155) ?? undefined,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="bg-sage/30 pb-16">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 pt-8">
        <Link href="/blog" className="text-sm text-ink/60 hover:text-ink">
          ← Back to blog
        </Link>
      </div>

      <article className="mx-auto max-w-3xl px-5 sm:px-8 py-8">
        <header className="text-center">
          {post.published_date && (
            <p className="text-sm font-medium uppercase tracking-wide text-brand">
              {formatDate(post.published_date)}
            </p>
          )}
          <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold leading-tight text-ink">
            {post.title}
          </h1>
          {post.author && (
            <p className="mt-4 text-ink/60">By {post.author.name}</p>
          )}
        </header>

        {post.photo_url && (
          <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl bg-sage-deep">
            <Photo src={post.photo_url} name={post.title} className="h-full w-full" />
          </div>
        )}

        <div className="prose-yoyu mx-auto mt-10 max-w-none text-lg text-ink/85">
          {(post.content ?? "")
            .split(/\n{2,}/)
            .map((para, i) => (
              <p key={i}>{para}</p>
            ))}
        </div>
      </article>
    </div>
  );
}
