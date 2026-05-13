import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPost, getAdjacentPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";
import { createClient } from "@/lib/supabase/server";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { PostNav } from "@/components/post-nav";
import { ViewCounter } from "@/components/view-counter";
import { LikeButton } from "@/components/like-button";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt ?? undefined,
  };
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  const supabase = await createClient();
  const [adjacent, { data: viewRow }, { data: likeRow }] = await Promise.all([
    getAdjacentPosts(slug, post.publishedAt),
    supabase.from("post_views").select("count").eq("post_id", post.id).single(),
    supabase.from("post_likes").select("count").eq("post_id", post.id).single(),
  ]);

  const initialViews = (viewRow as { count: number } | null)?.count ?? 0;
  const initialLikes = (likeRow as { count: number } | null)?.count ?? 0;

  return (
    <article>
      <header className="mb-8 pb-6 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          {post.category && (
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
              {post.category}
            </span>
          )}
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-full border border-gray-200 text-gray-500"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-2xl font-bold text-gray-900 leading-snug mb-2">{post.title}</h1>
        <div className="flex items-center justify-between mt-3">
          {post.publishedAt && (
            <p className="text-sm text-gray-400">{formatDate(post.publishedAt)}</p>
          )}
          <ViewCounter postId={post.id} slug={slug} initialCount={initialViews} />
        </div>
      </header>

      {post.content ? (
        <MarkdownRenderer content={post.content} />
      ) : (
        <p className="text-gray-400 text-sm">본문이 없습니다.</p>
      )}

      <div className="flex justify-center mt-10">
        <LikeButton postId={post.id} slug={slug} initialCount={initialLikes} />
      </div>

      <PostNav prev={adjacent.prev} next={adjacent.next} />
    </article>
  );
}
