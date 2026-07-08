import { getPublishedPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Sidebar from '@/components/Sidebar';
import type { Metadata } from 'next';
import type { BlogPost } from '@/types/blog';

export const metadata: Metadata = {
  title: 'Categories | Journals',
  description: 'Browse all categories on Journals.',
};

export const revalidate = 60;

export default async function CategoriesPage() {
  let posts: BlogPost[] = [];
  try {
    posts = await getPublishedPosts();
  } catch {}

  // Group by category
  const categoryMap = posts.reduce<Record<string, BlogPost[]>>((acc, post) => {
    if (!acc[post.category]) acc[post.category] = [];
    acc[post.category].push(post);
    return acc;
  }, {});

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl font-extrabold text-gray-900 border-b border-gray-100 pb-4 mb-8 tracking-tight">
            All Categories
          </h1>
          {Object.keys(categoryMap).length === 0 ? (
            <p className="text-gray-500 text-sm">No categories yet.</p>
          ) : (
            Object.entries(categoryMap).map(([cat, catPosts]) => (
              <section key={cat} className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 tracking-tight">
                    {cat}
                  </h2>
                  <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                    {catPosts.length}
                  </span>
                </div>
                {catPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </section>
            ))
          )}
        </div>
        <div className="w-full lg:w-64 shrink-0">
          <Sidebar recentPosts={posts} />
        </div>
      </div>
    </div>
  );
}
