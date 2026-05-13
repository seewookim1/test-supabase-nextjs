import { createClient } from "@/lib/supabase/server";
import { createStaticClient } from "@/lib/supabase/static";
import type { Post } from "@/types/post";

function mapRow(row: Record<string, unknown>): Post {
  return {
    id: row.id as string,
    title: row.title as string,
    slug: row.slug as string,
    excerpt: (row.excerpt as string | null) ?? null,
    content: (row.content as string | null) ?? null,
    category: (row.category as string | null) ?? null,
    tags: (row.tags as string[]) ?? [],
    publishedAt: (row.published_at as string | null) ?? null,
    status: row.status as string,
    createdAt: row.created_at as string,
  };
}

export async function getPosts(): Promise<Post[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("id, title, slug, excerpt, category, tags, published_at, status, created_at")
    .eq("status", "발행됨")
    .order("published_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map(mapRow);
}

export async function getPost(slug: string): Promise<Post | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "발행됨")
    .single();

  if (error || !data) return null;
  return mapRow(data as Record<string, unknown>);
}

export async function getAllSlugs(): Promise<string[]> {
  const supabase = createStaticClient();
  const { data } = await supabase
    .from("posts")
    .select("slug")
    .eq("status", "발행됨");

  return (data ?? []).map((r: { slug: string }) => r.slug);
}

export async function getAdjacentPosts(currentSlug: string, publishedAt: string | null) {
  const supabase = await createClient();

  const [{ data: prevData }, { data: nextData }] = await Promise.all([
    supabase
      .from("posts")
      .select("id, title, slug")
      .eq("status", "발행됨")
      .lt("published_at", publishedAt ?? "")
      .order("published_at", { ascending: false })
      .limit(1),
    supabase
      .from("posts")
      .select("id, title, slug")
      .eq("status", "발행됨")
      .gt("published_at", publishedAt ?? "")
      .order("published_at", { ascending: true })
      .limit(1),
  ]);

  return {
    prev: prevData?.[0]
      ? { id: prevData[0].id, title: prevData[0].title, slug: prevData[0].slug }
      : null,
    next: nextData?.[0]
      ? { id: nextData[0].id, title: nextData[0].title, slug: nextData[0].slug }
      : null,
  };
}
