import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch home engineering pillars section.
 */
export const fetchPillarsSection = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('pillarsSection/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('home_engineering_pillars');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch engineering pillars section');
  }
});
