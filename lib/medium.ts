import Parser from 'rss-parser';
import type { MediumFeed } from '@/types/medium-feed';
import type { MediumPost } from '@/types/medium-post';
import type { Post } from '@/types/post';
// scripts/smoke.mjs imports this file directly, hence the extension.
import { toMediumPost, type MediumRssItem } from './feed-mappers.ts';

type MediumRss = {
  items: MediumRssItem[];
};

const parser = new Parser<MediumRss>({
  customFields: {
    item: ['content:encoded'],
  },
});

const FEED_URL = 'https://medium.com/feed/@osman-koc';

async function fetchMediumPosts(): Promise<MediumPost[]> {
  const response = await fetch(FEED_URL, {
    headers: {
      Accept: 'application/rss+xml, application/xml',
    },
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch Medium feed: ${response.status}`);
  }

  const xml = await response.text();
  const { items } = await parser.parseString(xml);

  return (items ?? []).flatMap((item) => toMediumPost(item) ?? []);
}

export async function getMediumPosts(limit = 10, page = 1): Promise<MediumFeed> {
  try {
    const allPosts = await fetchMediumPosts();
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    return {
      posts: allPosts.slice(startIndex, endIndex),
      total: allPosts.length,
    };
  } catch (error) {
    console.error('Error fetching Medium posts:', error);
    return {
      posts: [],
      total: 0,
    };
  }
}

export async function getAllMediumPosts(): Promise<Post[]> {
  try {
    const posts = await fetchMediumPosts();
    return posts.map((post) => ({
      ...post,
      sourceName: 'Medium',
      sourceUrl: 'https://medium.com',
    }));
  } catch (error) {
    console.error('Error fetching Medium posts:', error);
    return [];
  }
}
