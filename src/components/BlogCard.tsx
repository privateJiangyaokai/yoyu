import Link from "next/link";
import type { BlogPost } from "@/lib/types";
import { Photo } from "./ui";

function formatDate(raw?: string | null): string {
  if (!raw) return "";
  const d = new Date(raw);
  if (isNaN(d.getTime())) return raw;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lg hover:shadow-ink/5"
    >
      <div className="aspect-[16/9] w-full overflow-hidden bg-sage-deep">
        <Photo
          src={post.photo_url}
          name={post.title}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        {post.published_date && (
          <p className="text-xs font-medium uppercase tracking-wide text-ink/45">
            {formatDate(post.published_date)}
          </p>
        )}
        <h3 className="mt-2 font-serif text-lg font-semibold text-ink leading-snug">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-2 text-sm text-ink/60 line-clamp-3">{post.excerpt}</p>
        )}
        <span className="mt-auto pt-4 text-sm font-medium text-brand group-hover:underline">
          Read more →
        </span>
      </div>
    </Link>
  );
}

export { formatDate };
