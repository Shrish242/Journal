import { getPostBySlug, getPublishedPosts } from '@/lib/posts';
import { formatDate } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug).catch(() => null);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: `${post.title} | Journals`,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  let post = null;
  let allPosts: Awaited<ReturnType<typeof getPublishedPosts>> = [];

  try {
    [post, allPosts] = await Promise.all([
      getPostBySlug(slug),
      getPublishedPosts(),
    ]);
  } catch {
    notFound();
  }

  if (!post || !post.published) notFound();

  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Back link */}
      <div className="mb-4">
        <Link href="/" className="text-sm text-blue-700 hover:underline">
          &larr; Back to Home
        </Link>
      </div>

      <article className="bg-white p-8 sm:p-12 rounded-2xl shadow-sm border border-gray-100">
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="flex justify-center items-center gap-3 mb-6">
            <Link
              href={`/categories/${encodeURIComponent(post.category)}`}
              className="text-xs font-medium tracking-wide uppercase bg-blue-50 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-100 transition-colors"
            >
              {post.category}
            </Link>
            <time className="text-sm text-gray-500 font-medium">{formatDate(post.createdAt)}</time>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4 tracking-tight">
            {post.title}
          </h1>
          <p className="text-gray-500 text-lg sm:text-xl font-medium max-w-2xl mx-auto leading-relaxed">{post.description}</p>
        </header>

        {/* Featured Image */}
        {post.image && (
          <div className="relative w-full h-72 sm:h-96 mb-10 rounded-xl overflow-hidden shadow-md">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 850px"
              priority
            />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-lg prose-blue max-w-none mb-12 text-gray-800 leading-loose" style={{ whiteSpace: 'pre-wrap' }}>
          {post.content}
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="border-t border-gray-100 pt-6 mt-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider mr-2">Tags:</span>
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/search?q=${encodeURIComponent(tag)}`}
                  className="text-sm bg-gray-50 text-gray-600 border border-gray-200 px-3 py-1 rounded-full hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      {/* Prev / Next Navigation */}
      <nav className="mt-8 flex justify-between gap-4 text-sm font-medium">
        {prevPost ? (
          <Link href={`/blog/${prevPost.slug}`} className="flex items-center gap-2 text-gray-500 hover:text-blue-700 transition-colors max-w-[45%]">
            <span>&larr;</span> <span className="truncate">{prevPost.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {nextPost ? (
          <Link href={`/blog/${nextPost.slug}`} className="flex items-center gap-2 text-gray-500 hover:text-blue-700 transition-colors max-w-[45%] text-right justify-end">
            <span className="truncate">{nextPost.title}</span> <span>&rarr;</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
