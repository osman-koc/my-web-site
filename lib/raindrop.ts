import { cache } from 'react';
import { Collection } from '@/types/collection';
import { Bookmark } from '@/types/bookmark';

const RAINDROP_TOKEN = process.env.RAINDROP_ACCESS_TOKEN;
const RAINDROP_API = 'https://api.raindrop.io/rest/v1';

export class CollectionNotAllowedError extends Error {
  constructor() {
    super('Collection not found');
    this.name = 'CollectionNotAllowedError';
  }
}

export function parseCollectionId(raw: string | number): number | null {
  const text = String(raw);
  if (!/^[1-9][0-9]{0,15}$/.test(text)) return null;
  const id = Number(text);
  return Number.isSafeInteger(id) ? id : null;
}

export const getCollections = cache(async (): Promise<Collection[]> => {
  if (!RAINDROP_TOKEN) {
    throw new Error('Raindrop access token is not configured');
  }

  try {
    const res = await fetch(`${RAINDROP_API}/collections`, {
      headers: {
        Authorization: `Bearer ${RAINDROP_TOKEN}`,
      },
      next: { revalidate: 3600 } // Cache for 1 hour
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch collections: ${res.statusText}`);
    }

    const data = await res.json();
    return data.items
      .filter((collection: any) => !collection.hidden)
      .map((collection: any) => ({
        _id: collection._id,
        title: collection.title,
        count: collection.count,
      }))
      .sort((a: Collection, b: Collection) => a.title.localeCompare(b.title));
  } catch (error) {
    console.error('Error fetching collections:', error);
    throw error;
  }
});

export const getBookmarksByCollection = cache(async (collectionId: number): Promise<Bookmark[]> => {
  if (!RAINDROP_TOKEN) {
    throw new Error('Raindrop access token is not configured');
  }

  // Only collections that getCollections() exposes may be read (blocks 0, -1, -99 and private ids).
  const validId = parseCollectionId(collectionId);
  if (validId === null) throw new CollectionNotAllowedError();
  const allowed = await getCollections();
  if (!allowed.some((c) => c._id === validId)) throw new CollectionNotAllowedError();

  try {
    const res = await fetch(
      `${RAINDROP_API}/raindrops/${validId}?perpage=50&sort=-created`,
      {
        headers: {
          Authorization: `Bearer ${RAINDROP_TOKEN}`,
        },
        next: { revalidate: 3600 } // Cache for 1 hour
      }
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch bookmarks: ${res.statusText}`);
    }

    const data = await res.json();
    return data.items.map((item: any) => ({
      _id: item._id,
      title: item.title,
      excerpt: item.excerpt || '',
      link: item.link,
      cover: item.cover || '/images/no-image.jpg',
      tags: item.tags || [],
      created: item.created,
    }));
  } catch (error) {
    console.error('Error fetching bookmarks:', error);
    throw error;
  }
});