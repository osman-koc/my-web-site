import { CollectionNotAllowedError, getBookmarksByCollection, parseCollectionId } from '@/lib/raindrop';
import { NextResponse, NextRequest } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const collectionId = parseCollectionId(id);
    if (collectionId === null) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    const bookmarks = await getBookmarksByCollection(collectionId);
    return NextResponse.json(bookmarks);
  } catch (error) {
    if (error instanceof CollectionNotAllowedError) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch bookmarks' }, { status: 500 });
  }
}
