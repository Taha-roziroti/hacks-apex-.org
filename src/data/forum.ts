import { forumPostsRaw } from './forumPostsData';

export interface ForumComment {
  author: string;
  age: string;
  score: number;
  body: string;
  replies?: ForumComment[];
}

export interface ForumPost {
  slug: string;
  category: string;
  categoryTone: 'purple' | 'blue' | 'green' | 'orange';
  title: string;
  excerpt: string;
  author: string;
  age: string;
  postedAt?: string;
  lastReplyLabel?: string;
  commentsCount: number;
  upvotes: number;
  flair?: string;
  body: string[];
  comments: ForumComment[];
  sourceTitle?: string;
  sourcePath?: string;
}

export const forumCategories = [
  { name: 'Detection', tone: 'orange', icon: 'refresh' },
  { name: 'Compatibility', tone: 'blue', icon: 'navBlog' },
  { name: 'Accounts', tone: 'green', icon: 'messageCircle' },
] as const;

function countComments(comments: ForumComment[]): number {
  return comments.reduce((sum, c) => sum + 1 + countComments(c.replies ?? []), 0);
}

function withCommentTotals(post: ForumPost): ForumPost {
  const total = countComments(post.comments);
  return { ...post, commentsCount: total };
}

export const forumPosts: ForumPost[] = forumPostsRaw.map(withCommentTotals);

export function getForumPost(slug: string): ForumPost | undefined {
  return forumPosts.find((p) => p.slug === slug);
}