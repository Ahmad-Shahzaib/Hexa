import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch home hero section from backend CMS.
 */
export const fetchHeroSection = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('heroSection/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('home_hero');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch hero section');
  }
});
