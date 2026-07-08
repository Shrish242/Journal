'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { BlogPost, CATEGORIES } from '@/types/blog';
import { uploadImage } from '@/lib/posts';
import { generateSlug } from '@/lib/utils';

interface PostFormProps {
  initialData?: Partial<BlogPost>;
  onSubmit: (data: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  submitting: boolean;
  submitLabel: string;
}

export default function PostForm({
  initialData,
  onSubmit,
  submitting,
  submitLabel,
}: PostFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? '');
  const [slug, setSlug] = useState(initialData?.slug ?? '');
  const [description, setDescription] = useState(initialData?.description ?? '');
  const [content, setContent] = useState(initialData?.content ?? '');
  const [category, setCategory] = useState(initialData?.category ?? CATEGORIES[0]);
  const [tags, setTags] = useState(initialData?.tags?.join(', ') ?? '');
  const [image, setImage] = useState(initialData?.image ?? '');
  const [imageUrl, setImageUrl] = useState(initialData?.image ?? '');
  const [published, setPublished] = useState(initialData?.published ?? true);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  // Auto-generate slug from title (only when not editing)
  useEffect(() => {
    if (!initialData?.slug) {
      setSlug(generateSlug(title));
    }
  }, [title, initialData?.slug]);

  const handleImageUrlChange = (val: string) => {
    setImageUrl(val);
    setImage(val);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const url = await uploadImage(file);
      setImage(url);
      setImageUrl(url);
    } catch (err: unknown) {
      setUploadError(
        err instanceof Error
          ? err.message
          : 'Upload failed. Check your Firebase Storage configuration.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) { setError('Title is required.'); return; }
    if (!slug.trim()) { setError('Slug is required.'); return; }
    if (!content.trim()) { setError('Content is required.'); return; }
    try {
      await onSubmit({
        title: title.trim(),
        slug: slug.trim(),
        description: description.trim(),
        content: content.trim(),
        category,
        tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
        image: image.trim(),
        published,
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="border border-red-400 bg-red-50 text-red-700 px-4 py-2 text-sm">
          {error}
        </div>
      )}

      {/* Title */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1 sans">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          placeholder="Enter post title"
        />
      </div>

      {/* Slug */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1 sans">
          Slug <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          required
          className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500 font-mono"
          placeholder="auto-generated-from-title"
        />
        <p className="text-xs text-gray-500 mt-1">Used in the URL: /blog/{slug || 'your-slug'}</p>
      </div>

      {/* Short Description */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1 sans">
          Short Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          placeholder="Brief summary shown in post previews (150–200 characters)"
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1 sans">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1 sans">
          Tags
        </label>
        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          placeholder="nextjs, react, typescript (comma-separated)"
        />
      </div>

      {/* Featured Image */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2 sans">
          Featured Image
        </label>
        <div className="space-y-2">
          <div>
            <p className="text-xs text-gray-600 mb-1">Option 1: Paste an image URL</p>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => handleImageUrlChange(e.target.value)}
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              placeholder="https://example.com/image.jpg"
            />
          </div>
          <div>
            <p className="text-xs text-gray-600 mb-1">Option 2: Upload an image</p>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="text-sm text-gray-700"
            />
            {uploading && <p className="text-xs text-blue-600 mt-1">Uploading...</p>}
            {uploadError && <p className="text-xs text-red-600 mt-1">{uploadError}</p>}
          </div>
        </div>

        {/* Image Preview */}
        {image && (
          <div className="mt-3 border border-gray-200 relative w-full h-40">
            <Image
              src={image}
              alt="Preview"
              fill
              className="object-cover"
              sizes="600px"
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1 sans">
          Content <span className="text-red-500">*</span>
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows={20}
          className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500 font-mono leading-relaxed"
          placeholder="Write your blog post here..."
        />
        <p className="text-xs text-gray-500 mt-1">
          Supports plain text. Use blank lines to separate paragraphs.
        </p>
      </div>

      {/* Published */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="published"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
          className="w-4 h-4"
        />
        <label htmlFor="published" className="text-sm font-bold text-gray-700 sans">
          Publish this post (visible on the blog)
        </label>
      </div>

      {/* Submit */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-2 bg-blue-700 text-white text-sm font-bold hover:bg-blue-800 disabled:opacity-60 sans"
        >
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
