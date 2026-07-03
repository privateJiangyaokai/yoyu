import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/momen";
import { BlogCard } from "@/components/BlogCard";

export const metadata: Metadata = {
  title: "Blog",
  description: "YoYu Insights — wellness guidance, reflections and practical tips from our community.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="bg-sage/30">
      <div className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">YoYu Insights</p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-ink">
            Wellness guidance from our community
          </h1>
          <p className="mt-3 max-w-2xl text-ink/60">
            Reflections, practical tips and stories to support your mind, body and spirit.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-white p-12 text-center">
            <p className="font-serif text-xl text-ink">No posts yet</p>
            <p className="mt-2 text-sm text-ink/60">Our first insights are on their way.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <BlogCard key={p.id} post={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
