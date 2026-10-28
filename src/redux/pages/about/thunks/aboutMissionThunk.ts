import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch about mission & strategic engineering section from backend CMS.
 */
export const fetchAboutMission = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('aboutMission/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('about_mission_vision');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch about mission section');
  }
});
