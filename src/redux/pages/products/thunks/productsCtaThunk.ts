import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch products consultation CTA section from backend CMS.
 */
export const fetchProductsCta = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('productsCta/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('catalogue_cta');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch catalogue CTA section');
  }
});
