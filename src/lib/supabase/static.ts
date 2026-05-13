import { createClient } from "@supabase/supabase-js";

/** 빌드 타임(generateStaticParams 등) 전용 — cookies() 없이 동작 */
export function createStaticClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
