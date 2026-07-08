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
    <aside className="space-y-5">

      {/* Search */}
      <div>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts…"
            className="flex-1 border border-gray-200 bg-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg font-medium bg-blue-700 text-white text-sm hover:bg-blue-800 transition-colors"
          >
            Go
          </button>
        </form>
      </div>

      {/* About */}
      <div className="bg-white border border-gray-100 rounded-xl p-5">
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">About</h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          Hi! I&apos;m a developer and writer sharing thoughts on technology, life, AI, gaming, and
          whatever else catches my attention.
        </p>
        <Link href="/about" className="mt-3 inline-block text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors">
          More about me →
        </Link>
      </div>

      {/* Categories */}
      <div className="bg-white border border-gray-100 rounded-xl p-5">
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Categories</h3>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/categories/${encodeURIComponent(cat)}`}
              className="text-xs font-medium px-2.5 py-1 rounded-md bg-gray-50 text-gray-600 border border-gray-100 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-100 transition-colors"
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <div className="bg-white border border-gray-100 rounded-xl p-5">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Recent Posts</h3>
          <ul className="space-y-3">
            {recentPosts.slice(0, 5).map((post) => (
              <li key={post.id}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-sm text-gray-700 hover:text-blue-700 transition-colors leading-snug line-clamp-2 block"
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
