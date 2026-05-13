import Link from "next/link";

interface AdjacentPost {
  id: string;
  title: string;
  slug: string;
}

interface PostNavProps {
  prev: AdjacentPost | null;
  next: AdjacentPost | null;
}

export function PostNav({ prev, next }: PostNavProps) {
  if (!prev && !next) return null;

  return (
    <nav className="mt-12 pt-6 border-t border-gray-200 grid grid-cols-2 gap-4">
      <div>
        {prev && (
          <Link
            href={`/posts/${prev.slug}`}
            className="group flex flex-col gap-1 text-sm"
          >
            <span className="text-gray-400 text-xs">← 이전 글</span>
            <span className="text-gray-700 group-hover:text-gray-900 font-medium line-clamp-2">
              {prev.title}
            </span>
          </Link>
        )}
      </div>
      <div className="text-right">
        {next && (
          <Link
            href={`/posts/${next.slug}`}
            className="group flex flex-col gap-1 text-sm"
          >
            <span className="text-gray-400 text-xs">다음 글 →</span>
            <span className="text-gray-700 group-hover:text-gray-900 font-medium line-clamp-2">
              {next.title}
            </span>
          </Link>
        )}
      </div>
    </nav>
  );
}
