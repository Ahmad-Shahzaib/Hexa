import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch products catalogue header section from backend CMS.
 */
export const fetchProductsHeader = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('productsHeader/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('catalogue_header');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch catalogue header section');
  }
});
