import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch projects landmarks section from backend CMS.
 */
export const fetchProjectsLandmarks = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('projectsLandmarks/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('projects_landmarks');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch projects landmarks section');
  }
});
