import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch home water systems section.
 */
export const fetchWaterSystemsSection = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('waterSystemsSection/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('home_water_systems');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch water systems section');
  }
});
