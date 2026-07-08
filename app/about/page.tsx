import Sidebar from '@/components/Sidebar';
import { getPublishedPosts } from '@/lib/posts';
import type { Metadata } from 'next';
import type { BlogPost } from '@/types/blog';

export const metadata: Metadata = {
  title: 'About | Journals',
  description: 'Learn more about the author of Journals.',
};

export const revalidate = 3600;

export default async function AboutPage() {
  let posts: BlogPost[] = [];
  try {
    posts = await getPublishedPosts();
  } catch { }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl font-extrabold text-gray-900 border-b border-gray-100 pb-4 mb-8 tracking-tight">
            About Me
          </h1>
          <div className="border border-gray-100 bg-white p-8 sm:p-10 rounded-2xl shadow-sm prose prose-lg prose-blue max-w-none text-gray-700 leading-loose">
            <p>
              Welcome to <strong>Journals</strong> — my little corner of the internet. I&apos;m a developer,
              thinker, and occasional writer sharing ideas on the topics I care about most.
            </p>
            <p>
              No particular format, no strict schedule. Think of it as a public journal
              with genuine opinions and unfiltered thoughts.
            </p>
            <h2>What I Write About</h2>
            <ul>
              <li><strong>Technology</strong> — trends, tools, and the state of the tech world</li>
              <li><strong>Programming</strong> — tutorials, tips, and code I find interesting</li>
              <li><strong>AI</strong> — the future of artificial intelligence and what it means for us</li>
              <li><strong>Sports</strong> — analysis, opinions, and moments that matter</li>
              <li><strong>Gaming</strong> — reviews, thoughts, and deep dives into games I love</li>
              <li><strong>Movies</strong> — film reviews and recommendations</li>
              <li><strong>Travel</strong> — places I&apos;ve been and things I&apos;ve seen</li>
              <li><strong>Life</strong> — personal reflections and observations</li>
              <li><strong>Critical Thinking</strong> — questioning assumptions and thinking deeper</li>
              <li><strong>Random Thoughts</strong> — exactly what it sounds like</li>
            </ul>
          </div>
        </div>
        <div className="w-full lg:w-64 shrink-0">
          <Sidebar recentPosts={posts} />
        </div>
      </div>
    </div>
  );
}
