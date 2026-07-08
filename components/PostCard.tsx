import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/types/blog';
import { formatDate } from '@/lib/utils';

interface PostCardProps {
  post: BlogPost;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="bg-white mb-6 rounded-xl border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow transition-all duration-200 overflow-hidden group">
      {post.image && (
        <div className="relative w-full h-52 overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 600px"
          />
        </div>
      )}
      <div className="p-6">
        {/* Meta row */}
        <div className="flex items-center gap-2 mb-3">
          <Link
            href={`/categories/${encodeURIComponent(post.category)}`}
            className="text-[11px] font-semibold tracking-widest uppercase text-blue-600 hover:text-blue-800 transition-colors"
          >
            {post.category}
          </Link>
          <span className="text-gray-300 select-none">·</span>
          <time className="text-xs text-gray-400">{formatDate(post.createdAt)}</time>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold leading-snug mb-2">
          <Link
            href={`/blog/${post.slug}`}
            className="text-gray-900 hover:text-blue-700 transition-colors"
          >
            {post.title}
          </Link>
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-4">
          {post.description}
        </p>

        {/* Read link */}
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-900 transition-colors group/link"
        >
          Read more
          <span className="transition-transform duration-150 group-hover/link:translate-x-0.5">→</span>
        </Link>
      </div>
    </article>
  );
}

