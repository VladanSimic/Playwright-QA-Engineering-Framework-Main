import { z } from 'zod';

export const profileSchema = z.object({
  username: z.string().min(1),
  bio: z.string().nullable(),
  image: z.string().nullable(),
  following: z.boolean(),
});

export const userSchema = z.object({
  email: z.string().email(),
  token: z.string().min(1),
  username: z.string().min(1),
  bio: z.string().nullable(),
  image: z.string().nullable(),
});

export const articleSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string(),
  body: z.string(),
  tagList: z.array(z.string()),
  createdAt: z.string().datetime().or(z.string().min(1)),
  updatedAt: z.string().datetime().or(z.string().min(1)),
  favorited: z.boolean(),
  favoritesCount: z.number().int().nonnegative(),
  author: profileSchema,
});

export const commentSchema = z.object({
  id: z.number().int(),
  createdAt: z.string().datetime().or(z.string().min(1)),
  updatedAt: z.string().datetime().or(z.string().min(1)),
  body: z.string(),
  author: profileSchema,
});

export const authResponseSchema = z.object({ user: userSchema });
export const articleResponseSchema = z.object({ article: articleSchema });
export const articlesResponseSchema = z.object({ articles: z.array(articleSchema), articlesCount: z.number().int().nonnegative() });
export const commentsResponseSchema = z.object({ comments: z.array(commentSchema) });
export const tagsResponseSchema = z.object({ tags: z.array(z.string()) });
export const errorResponseSchema = z.object({ errors: z.record(z.array(z.string()).or(z.string()).or(z.array(z.any()))).optional() });
