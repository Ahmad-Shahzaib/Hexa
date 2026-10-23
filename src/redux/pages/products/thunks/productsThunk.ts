import { createAsyncThunk } from '@reduxjs/toolkit';
import { getPageSections, getCategories, getProducts, getProduct, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch CMS sections for Products Catalogue page.
 */
export const fetchProductsSections = createAsyncThunk<
  Record<string, PageSectionItem>,
  void,
  { rejectValue: string }
>('products/fetchSections', async (_, { rejectWithValue }) => {
  try {
    const sections = await getPageSections('catalogue');
    return sections;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch products sections');
  }
});

/**
 * Thunk to fetch categories list.
 */
export const fetchCategories = createAsyncThunk<
  any[],
  void,
  { rejectValue: string }
>('products/fetchCategories', async (_, { rejectWithValue }) => {
  try {
    const categories = await getCategories();
    return categories;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch categories');
  }
});

/**
 * Thunk to fetch products with filters.
 */
export const fetchProductsList = createAsyncThunk<
  { data: any[]; meta?: any },
  { category?: string; search?: string; page?: number } | undefined,
  { rejectValue: string }
>('products/fetchList', async (params, { rejectWithValue }) => {
  try {
    const result = await getProducts(params);
    return result;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch products list');
  }
});

/**
 * Thunk to fetch a single product by slug.
 */
export const fetchProductBySlug = createAsyncThunk<
  any,
  string,
  { rejectValue: string }
>('products/fetchBySlug', async (slug, { rejectWithValue }) => {
  try {
    const product = await getProduct(slug);
    if (!product) throw new Error('Product not found');
    return product;
  } catch (error: any) {
    return rejectWithValue(error?.message || `Failed to fetch product ${slug}`);
  }
});
