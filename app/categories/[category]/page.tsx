import { getPostsByCategory, getPublishedPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Sidebar from '@/components/Sidebar';
import type { Metadata } from 'next';
import { BlogPost } from '@/types/blog';

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const name = decodeURIComponent(category);
  return {
    title: `${name} | My Personal Blog`,
    description: `Browse posts in the ${name} category.`,
  };
}

export const revalidate = 60;

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  // Sanitize: strip anything that isn't a letter, number, space, or dash
  const name = decodeURIComponent(category).replace(/[^a-zA-Z0-9\s\-_&]/g, '').slice(0, 100);

  let posts: BlogPost[] = [];
  let allPosts: BlogPost[] = [];
  try {
    [posts, allPosts] = await Promise.all([
      getPostsByCategory(name),
      getPublishedPosts(),
    ]);
  } catch { }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-gray-800 border-b-2 border-gray-300 pb-2 mb-6 sans">
            Category: {name}
          </h1>
          {posts.length === 0 ? (
            <p className="text-gray-500 text-sm">No posts in this category yet.</p>
          ) : (
            posts.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </div>
        <div className="w-full lg:w-64 shrink-0">
          <Sidebar recentPosts={allPosts} />
        </div>
      </div>
    </div>
  );
}
