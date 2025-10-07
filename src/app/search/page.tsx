import { getPosts } from '@/lib/posts';
import { SearchResults } from '@/components/search-results';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Metadata } from 'next';
import { SearchBar } from '@/components/search-bar';

export const metadata: Metadata = {
  title: 'Search | Tech News Four',
  description: 'Search for posts on the Tech News Four blog.',
};

function SearchSuspenseFallback() {
    return (
        <div className="space-y-8">
            <Skeleton className="h-10 w-1/3" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Skeleton className="h-96" />
                <Skeleton className="h-96" />
                <Skeleton className="h-96" />
            </div>
        </div>
    )
}

export default async function SearchPage() {
  const posts = getPosts();

  return (
    <div className="space-y-8">
        <div className="max-w-xl mx-auto">
            <h1 className="text-center font-headline text-4xl font-bold mb-4">Search Posts</h1>
            <SearchBar />
        </div>
        <Suspense fallback={<SearchSuspenseFallback />}>
            <SearchResults posts={posts} />
        </Suspense>
    </div>
  );
}
