import { Suspense } from 'react';
import { PostGrid } from '@/components/post-grid';
import { getBlogPosts } from '@/lib/blog';
import { PostGridSkeleton } from '@/components/post-grid-skeleton';
import { ClientPagination } from '@/components/client-pagination';
import { GetMetada } from '@/lib/page-metadata';

export const metadata = GetMetada('blog');

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const params = await searchParams;
  const requestedPage = typeof params.page === 'string' ? Number(params.page) : 1;
  const validPage = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const postsPerPage = 10;

  const { posts, total, page: currentPage } = await getBlogPosts(postsPerPage, validPage);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Writing</h1>
        <p className="text-muted-foreground">
          Read my latest blog post about web development, technology, and software engineering practices.
        </p>
      </div>

      <Suspense fallback={<PostGridSkeleton />}>
        <PostGrid posts={posts} />
        <ClientPagination
          currentPage={currentPage}
          postsPerPage={postsPerPage}
          totalPosts={total}
        />
      </Suspense>
    </div>
  );
}