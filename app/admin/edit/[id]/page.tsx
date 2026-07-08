'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter, useParams } from 'next/navigation';
import { getPostById, updatePost } from '@/lib/posts';
import { BlogPost } from '@/types/blog';
import PostForm from '@/components/PostForm';
import Link from 'next/link';

export default function EditPostPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [post, setPost] = useState<BlogPost | null>(null);
  const [fetching, setFetching] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [fetchError, setFetchError] = useState('');

  useEffect(() => {
    if (!loading && !user) router.replace('/admin');
  }, [user, loading, router]);

  useEffect(() => {
    if (user && id) {
      getPostById(id)
        .then((p) => {
          if (!p) setFetchError('Post not found.');
          else setPost(p);
        })
        .catch(() => setFetchError('Error loading post.'))
        .finally(() => setFetching(false));
    }
  }, [user, id]);

  if (loading || !user) return <div className="p-8 text-center text-gray-500 text-sm">Loading...</div>;
  if (fetching) return <div className="p-8 text-center text-gray-500 text-sm">Loading post...</div>;
  if (fetchError) return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <p className="text-red-600">{fetchError}</p>
      <Link href="/admin/dashboard" className="text-blue-700 underline text-sm mt-2 inline-block">Back to Dashboard</Link>
    </div>
  );

  const handleSubmit = async (data: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>) => {
    setSubmitting(true);
    try {
      await updatePost(id, data);
      setSuccess('Post updated successfully!');
      setTimeout(() => router.push('/admin/dashboard'), 1500);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin/dashboard" className="text-sm text-blue-700 hover:underline">
          &larr; Back to Dashboard
        </Link>
      </div>
      <h1 className="text-2xl font-bold text-gray-800 border-b-2 border-gray-300 pb-2 mb-6 sans">
        Edit Post
      </h1>
      {success && (
        <div className="mb-4 border border-green-400 bg-green-50 text-green-700 px-4 py-2 text-sm">
          {success}
        </div>
      )}
      <div className="border border-gray-200 bg-white p-6">
        {post && (
          <PostForm
            initialData={post}
            onSubmit={handleSubmit}
            submitting={submitting}
            submitLabel="Update Post"
          />
        )}
      </div>
    </div>
  );
}
