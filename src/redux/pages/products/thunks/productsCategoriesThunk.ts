import { createAsyncThunk } from '@reduxjs/toolkit';
import { getCategories } from '@/lib/api';

/**
 * Thunk to fetch categories list from backend CMS.
 */
export const fetchCategories = createAsyncThunk<
  any[],
  void,
  { rejectValue: string }
>('productsCategories/fetch', async (_, { rejectWithValue }) => {
  try {
    const categories = await getCategories();
    return categories;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch categories');
  }
});
