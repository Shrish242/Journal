'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { getPublishedPosts } from '@/lib/posts';
import { BlogPost } from '@/types/blog';
import PostCard from '@/components/PostCard';
import Sidebar from '@/components/Sidebar';

function SearchResults() {
  const searchParams = useSearchParams();
  const q = (searchParams.get('q') || '').slice(0, 200);
  const [results, setResults] = useState<BlogPost[]>([]);
  const [allPosts, setAllPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPublishedPosts()
      .then((posts) => {
        setAllPosts(posts);
        if (q) {
          const lower = q.toLowerCase();
          setResults(
            posts.filter(
              (post) =>
                post.title.toLowerCase().includes(lower) ||
                post.category.toLowerCase().includes(lower) ||
                post.tags.some((t) => t.toLowerCase().includes(lower)) ||
                post.description.toLowerCase().includes(lower)
            )
          );
        } else {
          setResults([]);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-gray-800 border-b-2 border-gray-300 pb-2 mb-6 sans">
            {q ? `Search results for: "${q}"` : 'Search'}
          </h1>
          {loading ? (
            <p className="text-gray-500 text-sm">Searching...</p>
          ) : !q ? (
            <p className="text-gray-500 text-sm">Enter a search term to find posts.</p>
          ) : results.length === 0 ? (
            <p className="text-gray-500 text-sm">No posts found for &ldquo;{q}&rdquo;.</p>
          ) : (
            <>
              <p className="text-sm text-gray-500 mb-4">{results.length} post(s) found.</p>
              {results.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </>
          )}
        </div>
        <div className="w-full lg:w-64 shrink-0">
          <Sidebar recentPosts={allPosts} />
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
      <SearchResults />
    </Suspense>
  );
}
