'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { createPost } from '@/lib/posts';
import PostForm from '@/components/PostForm';
import { BlogPost } from '@/types/blog';
import Link from 'next/link';

export default function NewPostPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!loading && !user) router.replace('/admin');
  }, [user, loading, router]);

  if (loading || !user) return <div className="p-8 text-center text-gray-500 text-sm">Loading...</div>;

  const handleSubmit = async (data: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>) => {
    setSubmitting(true);
    try {
      const id = await createPost(data);
      setSuccess('Post created successfully!');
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
        Create New Post
      </h1>
      {success && (
        <div className="mb-4 border border-green-400 bg-green-50 text-green-700 px-4 py-2 text-sm">
          {success}
        </div>
      )}
      <div className="border border-gray-200 bg-white p-6">
        <PostForm onSubmit={handleSubmit} submitting={submitting} submitLabel="Create Post" />
      </div>
    </div>
  );
}
