import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch about hero section from backend CMS.
 */
export const fetchAboutHero = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('aboutHero/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('about_hero');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch about hero section');
  }
});
