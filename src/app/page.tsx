import { Suspense } from "react";

export const revalidate = 60; // 60초마다 ISR
import { getPosts } from "@/lib/posts";
import { PostCard } from "@/components/post-card";

export default function HomePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">최근 글</h1>
      <Suspense fallback={<div className="text-sm text-gray-400">글 목록을 불러오는 중...</div>}>
        <PostList />
      </Suspense>
    </div>
  );
}

async function PostList() {
  const posts = await getPosts();

  if (posts.length === 0) {
    return <p className="text-gray-500 text-sm">아직 발행된 글이 없습니다.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
