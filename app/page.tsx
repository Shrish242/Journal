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
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Section header */}
          <div className="flex items-baseline justify-between mb-7">
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Latest Posts</h1>
            {posts.length > 0 && (
              <span className="text-xs text-gray-400 font-medium">{posts.length} article{posts.length !== 1 ? 's' : ''}</span>
            )}
          </div>

          {posts.length === 0 ? (
            <div className="bg-white border border-gray-100 rounded-xl p-12 text-center">
              <p className="text-lg font-semibold text-gray-700 mb-1">Nothing here yet</p>
              <p className="text-sm text-gray-400">Posts will appear here once they&apos;re published.</p>
            </div>
          ) : (
            posts.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-60 shrink-0">
          <Sidebar recentPosts={posts} />
        </div>
      </div>
    </div>
  );
}
