"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface Props {
  postId: string;
  slug: string;
  initialCount: number;
}

export function LikeButton({ postId, slug, initialCount }: Props) {
  const [count, setCount] = useState(initialCount);
  const [liked, setLiked] = useState(false);
  const [pending, setPending] = useState(false);

  const storageKey = `liked-${postId}`;

  useEffect(() => {
    setLiked(localStorage.getItem(storageKey) === "1");

    const supabase = createClient();
    const channel = supabase
      .channel(`likes-${postId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "post_likes",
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
  }, [postId, storageKey]);

  async function handleClick() {
    if (pending) return;
    setPending(true);

    const nextLiked = !liked;
    setLiked(nextLiked);
    setCount((c) => c + (nextLiked ? 1 : -1));

    if (nextLiked) {
      localStorage.setItem(storageKey, "1");
    } else {
      localStorage.removeItem(storageKey);
    }

    await fetch(`/api/likes/${slug}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ increment: nextLiked }),
    });

    setPending(false);
  }

  return (
    <button
      onClick={handleClick}
      disabled={pending}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm transition-colors ${
        liked
          ? "border-pink-300 bg-pink-50 text-pink-600"
          : "border-gray-200 bg-white text-gray-500 hover:border-pink-200 hover:text-pink-500"
      }`}
    >
      <Heart size={14} className={liked ? "fill-pink-500 text-pink-500" : ""} />
      <span>{count.toLocaleString()}</span>
    </button>
  );
}
