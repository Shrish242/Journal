import { getPublishedPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Sidebar from '@/components/Sidebar';
import type { BlogPost } from '@/types/blog';

export const revalidate = 60;

export default async function HomePage() {
  let posts: BlogPost[] = [];
  try {
    posts = await getPublishedPosts();
  } catch {
    // Firestore may not be configured yet; show empty state
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl font-extrabold text-gray-900 border-b border-gray-100 pb-4 mb-8 tracking-tight">
            Latest Posts
          </h1>
          {posts.length === 0 ? (
            <div className="border border-gray-100 bg-white p-12 rounded-xl text-center shadow-sm">
              <p className="text-xl font-medium text-gray-700 mb-3">No posts yet.</p>
              <p className="text-gray-500">
                Head to the{' '}
                <a href="/admin" className="text-blue-700 hover:text-blue-800 font-medium hover:underline transition-colors">
                  admin panel
                </a>{' '}
                to create your first post.
              </p>
            </div>
          ) : (
            posts.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-64 shrink-0">
          <Sidebar recentPosts={posts} />
        </div>
      </div>
    </div>
  );
}
