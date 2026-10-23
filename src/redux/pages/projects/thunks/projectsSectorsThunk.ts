import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch projects sectors grid section from backend CMS.
 */
export const fetchProjectsSectors = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('projectsSectors/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('projects_sectors_grid');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch projects sectors grid section');
  }
});
