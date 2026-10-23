import { createAsyncThunk } from '@reduxjs/toolkit';
import { getPageSections, PageSectionItem } from '@/lib/api';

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
