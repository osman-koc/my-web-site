// Pure mapping of external feed and API items. Only relative and package imports
// (besides types), so that scripts/smoke.mjs can import this file directly.
import sanitizeHtml from 'sanitize-html';
import he from 'he';
import type { Bookmark } from '@/types/bookmark';
import type { MediumPost } from '@/types/medium-post';
import { safeHttpUrl } from './safe-url.ts';

export type MediumRssItem = {
  title: string;
  link: string;
  pubDate?: string;
  isoDate?: string;
  content?: string;
  contentSnippet?: string;
  'content:encoded'?: string;
  enclosure?: {
    url?: string;
  };
};

const FALLBACK_IMAGE = '/images/no-image.jpg';
const SNIPPET_LENGTH = 160;

function extractImageFromContent(content: string): string {
  const imgMatch = content.match(/<img[^>]+src="([^">]+)"/);
  return imgMatch ? imgMatch[1] : FALLBACK_IMAGE;
}

// Returns null when the link is not http(s).
export function toMediumPost(item: MediumRssItem): MediumPost | null {
  if (!safeHttpUrl(item.link)) return null;

  const decodedTitle = he.decode(item.title);
  const content = item['content:encoded'] ?? item.content ?? '';
  const plainText = sanitizeHtml(content, { allowedAttributes: {}, allowedTags: [] })
    .replace(/\s+/g, ' ')
    .trim();
  const snippet = plainText.length > SNIPPET_LENGTH
    ? `${plainText.slice(0, SNIPPET_LENGTH - 3).trimEnd()}...`
    : plainText;

  return {
    title: decodedTitle,
    link: item.link,
    pubDate: item.isoDate ?? item.pubDate ?? '',
    contentSnippet: snippet,
    thumbnail: safeHttpUrl(item.enclosure?.url || extractImageFromContent(content)) ?? FALLBACK_IMAGE,
  };
}

// Takes a raw Raindrop item. Returns null when the link is not http(s).
export function toBookmark(item: any): Bookmark | null {
  if (!safeHttpUrl(item.link)) return null;

  return {
    _id: item._id,
    title: item.title,
    excerpt: item.excerpt || '',
    link: item.link,
    cover: safeHttpUrl(item.cover) ?? FALLBACK_IMAGE,
    tags: item.tags || [],
    created: item.created,
  };
}
