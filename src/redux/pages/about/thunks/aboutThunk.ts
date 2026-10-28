import { createAsyncThunk } from '@reduxjs/toolkit';
import { getPageSections, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch all dynamic CMS sections for the About Us page.
 */
export const fetchAboutSections = createAsyncThunk<
  Record<string, PageSectionItem>,
  void,
  { rejectValue: string }
>('about/fetchSections', async (_, { rejectWithValue }) => {
  try {
    const sections = await getPageSections('about');
    return sections;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch about sections');
  }
});
