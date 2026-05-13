import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const { increment } = (await req.json()) as { increment: boolean };
  const supabase = await createClient();

  const { data: post } = await supabase
    .from("posts")
    .select("id")
    .eq("slug", slug)
    .eq("status", "발행됨")
    .single();

  if (!post) return NextResponse.json({ error: "not found" }, { status: 404 });

  await supabase.rpc("toggle_like", { p_post_id: post.id, p_increment: increment });

  return NextResponse.json({ ok: true });
}
