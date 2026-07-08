import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/types/blog';
import { formatDate } from '@/lib/utils';

interface PostCardProps {
  post: BlogPost;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="border border-gray-100 bg-white mb-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 overflow-hidden group">
      {post.image && (
        <div className="relative w-full h-56 overflow-hidden border-b border-gray-100">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 600px"
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <Link
            href={`/categories/${encodeURIComponent(post.category)}`}
            className="text-xs font-medium tracking-wide uppercase bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md hover:bg-blue-100 transition-colors"
          >
            {post.category}
          </Link>
          <time className="text-xs text-gray-500 font-medium">{formatDate(post.createdAt)}</time>
        </div>
        <h2 className="text-2xl font-bold mb-3 leading-snug">
          <Link
            href={`/blog/${post.slug}`}
            className="text-gray-900 hover:text-blue-700 transition-colors"
          >
            {post.title}
          </Link>
        </h2>
        <p className="text-sm text-gray-600 mb-5 leading-relaxed line-clamp-3">
          {post.description}
        </p>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 text-sm px-5 py-2 font-medium rounded-md border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white transition-all duration-200"
        >
          Read Article <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
