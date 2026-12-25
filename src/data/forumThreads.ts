export const FORUM_THREAD_SLUGS = [
  'apex-cheat-detection-reports',
  'apex-cloud-dma-compatibility',
  'apex-hwid-spoofer-compatibility',
  'apex-ban-appeal-questions',
] as const;

export type ForumThreadSlug = (typeof FORUM_THREAD_SLUGS)[number];