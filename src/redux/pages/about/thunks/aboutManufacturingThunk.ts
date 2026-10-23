import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch about timeline & manufacturing facilities section from backend CMS.
 */
export const fetchAboutManufacturing = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('aboutManufacturing/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('about_manufacturing');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch about manufacturing section');
  }
});
