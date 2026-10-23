import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch roof fans section.
 */
export const fetchRoofFansSection = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('roofFansSection/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('home_roof_fans');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch roof fans section');
  }
});
