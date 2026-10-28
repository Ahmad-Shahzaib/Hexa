import { createAsyncThunk } from '@reduxjs/toolkit';
import { getPageSections, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch all dynamic CMS sections for the Home page.
 */
export const fetchHomeSections = createAsyncThunk<
  Record<string, PageSectionItem>,
  void,
  { rejectValue: string }
>('home/fetchSections', async (_, { rejectWithValue }) => {
  try {
    const sections = await getPageSections('home');
    return sections;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch home sections');
  }
});
