'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BlogPost } from '@/types/blog';
import { CATEGORIES } from '@/types/blog';

interface SidebarProps {
  recentPosts: BlogPost[];
}

export default function Sidebar({ recentPosts }: SidebarProps) {
  const [search, setSearch] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/search?q=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <aside className="space-y-6">
      {/* About Me */}
      <div className="border border-gray-100 bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="bg-gray-50/80 border-b border-gray-100 px-5 py-3">
          <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">About Me</h3>
        </div>
        <div className="p-5 text-sm text-gray-600 leading-loose">
          <p>
            Hi! I&apos;m a writer, developer, and occasional thinker. This is my corner of the
            internet where I share thoughts on technology, life, gaming, and whatever
            else catches my attention.
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="border border-gray-100 bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="bg-gray-50/80 border-b border-gray-100 px-5 py-3">
          <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Search</h3>
        </div>
        <div className="p-5">
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts..."
              className="flex-1 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-md font-medium bg-blue-700 text-white text-sm hover:bg-blue-800 transition-colors shadow-sm"
            >
              Go
            </button>
          </form>
        </div>
      </div>

      {/* Categories */}
      <div className="border border-gray-100 bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="bg-gray-50/80 border-b border-gray-100 px-5 py-3">
          <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Categories</h3>
        </div>
        <ul className="divide-y divide-gray-50">
          {CATEGORIES.map((cat) => (
            <li key={cat}>
              <Link
                href={`/categories/${encodeURIComponent(cat)}`}
                className="block px-5 py-3 text-sm font-medium text-gray-600 hover:text-blue-700 hover:bg-blue-50/50 transition-colors"
              >
                {cat}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <div className="border border-gray-100 bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="bg-gray-50/80 border-b border-gray-100 px-5 py-3">
            <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Recent Posts</h3>
          </div>
          <ul className="divide-y divide-gray-50">
            {recentPosts.slice(0, 5).map((post) => (
              <li key={post.id}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block px-5 py-3 text-sm font-medium text-gray-600 hover:text-blue-700 hover:bg-blue-50/50 transition-colors leading-relaxed"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
