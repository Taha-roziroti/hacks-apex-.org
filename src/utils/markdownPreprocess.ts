const IMAGE_PLACEHOLDER = '/images/showcase/placeholder-16x9.webp';

/** Normalize legacy markdown image tokens before render. */
export function preprocessMarkdownBody(body: string, _pageId?: string): string {
  if (!body) return body;

  const legacyHero =
    /!\[[^\]]*]\([^)]*gameplay[^)]*\)/i;
  if (legacyHero.test(body)) {
    return body.replace(legacyHero, `![[Image description]](${IMAGE_PLACEHOLDER})`);
  }

  return body;
}