import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const supabase = await createClient();

  // slug로 post_id 조회
  const { data: post } = await supabase
    .from("posts")
    .select("id")
    .eq("slug", slug)
    .eq("status", "발행됨")
    .single();

  if (!post) return NextResponse.json({ error: "not found" }, { status: 404 });

  await supabase.rpc("increment_view_count", { p_post_id: post.id });

  return NextResponse.json({ ok: true });
}
