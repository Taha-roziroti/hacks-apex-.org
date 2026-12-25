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

export function getForumPost(slug: string): ForumPost | undefined {
  return forumPosts.find((p) => p.slug === slug);
}

export const forumPosts: ForumPost[] = [
  {
    slug: 'apex-cheat-detection-reports',
    category: 'Detection',
    categoryTone: 'orange',
    title: 'Apex Legends Cheat Detection Reports',
    excerpt:
      'Discuss Apex Legends anti-cheat announcements, published software information and community observations.',
    author: 'Moderator',
    age: 'Pinned',
    commentsCount: 0,
    upvotes: 0,
    flair: 'Detection',
    body: [],
    comments: [],
    sourcePath: '/forum/apex-cheat-detection-reports/',
  },
  {
    slug: 'apex-cloud-dma-compatibility',
    category: 'Compatibility',
    categoryTone: 'blue',
    title: 'Apex Legends Cloud DMA Compatibility Questions',
    excerpt:
      'Discuss Apex Cloud DMA requirements, Windows compatibility and the Hyper-V environment described by the provider.',
    author: 'Moderator',
    age: 'Pinned',
    commentsCount: 0,
    upvotes: 0,
    flair: 'Cloud DMA',
    body: [],
    comments: [],
    sourcePath: '/forum/apex-cloud-dma-compatibility/',
  },
  {
    slug: 'apex-hwid-spoofer-compatibility',
    category: 'Compatibility',
    categoryTone: 'blue',
    title: 'Apex Legends HWID Spoofer Compatibility',
    excerpt:
      'Discuss Apex HWID spoofer compatibility information, Javelin references and the hardware identification terms in the provider listing.',
    author: 'Moderator',
    age: 'Pinned',
    commentsCount: 0,
    upvotes: 0,
    flair: 'HWID',
    body: [],
    comments: [],
    sourcePath: '/forum/apex-hwid-spoofer-compatibility/',
  },
  {
    slug: 'apex-ban-appeal-questions',
    category: 'Accounts',
    categoryTone: 'green',
    title: 'Apex Legends Ban Appeal Questions',
    excerpt:
      'Discuss Apex Legends account actions, EA appeal resources and questions about account-level restrictions.',
    author: 'Moderator',
    age: 'Pinned',
    commentsCount: 0,
    upvotes: 0,
    flair: 'Appeals',
    body: [],
    comments: [],
    sourcePath: '/forum/apex-ban-appeal-questions/',
  },
];