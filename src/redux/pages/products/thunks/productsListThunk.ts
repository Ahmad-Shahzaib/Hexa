import { createAsyncThunk } from '@reduxjs/toolkit';
import { getProducts } from '@/lib/api';

/**
 * Thunk to fetch products with category, search and pagination filters.
 */
export const fetchProductsList = createAsyncThunk<
  { data: any[]; meta?: any },
  { category?: string; search?: string; page?: number } | undefined,
  { rejectValue: string }
>('productsList/fetch', async (params, { rejectWithValue }) => {
  try {
    const result = await getProducts(params);
    return result;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch products list');
  }
});
