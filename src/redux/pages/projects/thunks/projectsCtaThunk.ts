import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch projects CTA section from backend CMS.
 */
export const fetchProjectsCta = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('projectsCta/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('projects_cta');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch projects CTA section');
  }
});
