import { createAsyncThunk } from '@reduxjs/toolkit';
import { getPageSections, getArticles, getArticle, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch CMS sections for Engineering Bulletin / Blog page.
 */
export const fetchBlogSections = createAsyncThunk<
  Record<string, PageSectionItem>,
  void,
  { rejectValue: string }
>('blog/fetchSections', async (_, { rejectWithValue }) => {
  try {
    const sections = await getPageSections('blog');
    return sections;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch blog sections');
  }
});

/**
 * Thunk to fetch articles list, optionally filtered by category.
 */
export const fetchArticlesList = createAsyncThunk<
  { data: any[]; meta?: any },
  string | undefined,
  { rejectValue: string }
>('blog/fetchArticles', async (category, { rejectWithValue }) => {
  try {
    const result = await getArticles(category);
    return result;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch articles');
  }
});

/**
 * Thunk to fetch a single article by slug.
 */
export const fetchArticleBySlug = createAsyncThunk<
  any,
  string,
  { rejectValue: string }
>('blog/fetchArticleBySlug', async (slug, { rejectWithValue }) => {
  try {
    const article = await getArticle(slug);
    if (!article) throw new Error('Article not found');
    return article;
  } catch (error: any) {
    return rejectWithValue(error?.message || `Failed to fetch article ${slug}`);
  }
});
