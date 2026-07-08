'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { getAllPosts, deletePost, deleteImage } from '@/lib/posts';
import { BlogPost } from '@/types/blog';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';

export default function AdminDashboard() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [fetching, setFetching] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/admin');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      getAllPosts()
        .then(setPosts)
        .catch(() => {})
        .finally(() => setFetching(false));
    }
  }, [user]);

  const handleDelete = async (post: BlogPost) => {
    if (!post.id) return;
    if (!confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    setDeletingId(post.id);
    try {
      // Delete image from storage if it was uploaded there
      if (post.image && post.image.includes('firebasestorage')) {
        await deleteImage(post.image).catch(() => {});
      }
      await deletePost(post.id);
      setPosts((prev) => prev.filter((p) => p.id !== post.id));
      setMessage(`Deleted "${post.title}".`);
    } catch {
      setMessage('Error deleting post.');
    } finally {
      setDeletingId(null);
    }
  };

  if (loading || !user) {
    return (
      <div className="p-8 text-center text-gray-500 text-sm">Loading...</div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800 sans">Admin Dashboard</h1>
        <div className="flex gap-3 items-center">
          <span className="text-sm text-gray-500">{user.email}</span>
          <button
            onClick={() => logout().then(() => router.replace('/admin'))}
            className="text-sm px-3 py-1 border border-gray-400 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      </div>

      {message && (
        <div className="mb-4 border border-green-400 bg-green-50 text-green-700 px-4 py-2 text-sm">
          {message}
        </div>
      )}

      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-gray-600">{posts.length} total post(s)</p>
        <Link
          href="/admin/new"
          className="px-4 py-2 bg-blue-700 text-white text-sm hover:bg-blue-800"
        >
          + New Post
        </Link>
      </div>

      {fetching ? (
        <p className="text-sm text-gray-500">Loading posts...</p>
      ) : posts.length === 0 ? (
        <div className="border border-gray-200 bg-white p-8 text-center text-gray-500">
          <p>No posts yet.</p>
          <Link href="/admin/new" className="text-blue-700 underline text-sm mt-2 inline-block">
            Create your first post
          </Link>
        </div>
      ) : (
        <div className="border border-gray-200 bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-200">
                <th className="text-left px-4 py-2 font-bold text-gray-700">Title</th>
                <th className="text-left px-4 py-2 font-bold text-gray-700 hidden sm:table-cell">Category</th>
                <th className="text-left px-4 py-2 font-bold text-gray-700 hidden md:table-cell">Date</th>
                <th className="text-left px-4 py-2 font-bold text-gray-700">Status</th>
                <th className="text-left px-4 py-2 font-bold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2">
                    <Link
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      className="text-blue-700 hover:underline"
                    >
                      {post.title}
                    </Link>
                  </td>
                  <td className="px-4 py-2 hidden sm:table-cell text-gray-600">{post.category}</td>
                  <td className="px-4 py-2 hidden md:table-cell text-gray-600">
                    {formatDate(post.createdAt)}
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={`text-xs px-2 py-0.5 border ${
                        post.published
                          ? 'border-green-400 text-green-700 bg-green-50'
                          : 'border-gray-300 text-gray-500 bg-gray-50'
                      }`}
                    >
                      {post.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex gap-2">
                      <Link
                        href={`/admin/edit/${post.id}`}
                        className="text-blue-700 hover:underline"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(post)}
                        disabled={deletingId === post.id}
                        className="text-red-600 hover:underline disabled:opacity-50"
                      >
                        {deletingId === post.id ? '...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
