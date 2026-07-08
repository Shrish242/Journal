export interface BlogPost {
  id?: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  image: string;
  category: string;
  tags: string[];
  createdAt: Date | string;
  updatedAt: Date | string;
  published: boolean;
}

export interface BlogPostFormData {
  title: string;
  slug: string;
  description: string;
  content: string;
  image: string;
  category: string;
  tags: string;
  published: boolean;
}

export const CATEGORIES = [
  'Technology',
  'Programming',
  'AI',
  'Sports',
  'Travel',
  'Gaming',
  'Movies',
  'Life',
  'Critical Thinking',
  'Random Thoughts',
];
