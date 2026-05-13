import Link from "next/link";
import type { Post } from "@/types/post";

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.slug}`} className="block group">
      <article className="border border-gray-200 rounded-lg p-5 hover:border-gray-400 transition-colors bg-white">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          {post.category && (
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
              {post.category}
            </span>
          )}
          {post.tags.map((tag) => (
            <span key={tag} className="text-xs px-2 py-0.5 rounded-full border border-gray-200 text-gray-500">
              {tag}
            </span>
          ))}
        </div>
        <h2 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 mb-1 leading-snug">
          {post.title}
        </h2>
        {post.excerpt && (
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{post.excerpt}</p>
        )}
        {post.publishedAt && (
          <p className="text-xs text-gray-400 mt-2">{formatDate(post.publishedAt)}</p>
        )}
      </article>
    </Link>
  );
}
