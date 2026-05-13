export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  category: string | null;
  tags: string[];
  publishedAt: string | null;
  status: string;
  createdAt: string;
}

export interface PostView {
  postId: string;
  count: number;
}

export interface PostLike {
  postId: string;
  count: number;
}
