"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface Props {
  postId: string;
  slug: string;
  initialCount: number;
}

export function ViewCounter({ postId, slug, initialCount }: Props) {
  const [count, setCount] = useState(initialCount);

  useEffect(() => {
    // 조회수 증가 API 호출
    fetch(`/api/views/${slug}`, { method: "POST" });

    // Realtime 구독
    const supabase = createClient();
    const channel = supabase
      .channel(`views-${postId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "post_views",
          filter: `post_id=eq.${postId}`,
        },
        (payload) => {
          setCount((payload.new as { count: number }).count);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [postId, slug]);

  return (
    <span className="flex items-center gap-1 text-xs text-gray-400">
      <Eye size={13} />
      {count.toLocaleString()}
    </span>
  );
}
