import { createAsyncThunk } from '@reduxjs/toolkit';
import { getProduct } from '@/lib/api';

/**
 * Thunk to fetch a single product by slug from backend CMS.
 */
export const fetchProductBySlug = createAsyncThunk<
  any,
  string,
  { rejectValue: string }
>('productDetail/fetch', async (slug, { rejectWithValue }) => {
  try {
    const product = await getProduct(slug);
    if (!product) throw new Error('Product not found');
    return product;
  } catch (error: any) {
    return rejectWithValue(error?.message || `Failed to fetch product ${slug}`);
  }
});
