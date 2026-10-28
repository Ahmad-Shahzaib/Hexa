import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch about manufacturing bento pillars section from backend CMS.
 */
export const fetchAboutPillars = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('aboutPillars/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('about_pillars');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch about pillars section');
  }
});
