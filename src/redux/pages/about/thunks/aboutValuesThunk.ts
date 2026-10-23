import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch about standards & accreditations section from backend CMS.
 */
export const fetchAboutValues = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('aboutValues/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('about_values_standards');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch about standards section');
  }
});
