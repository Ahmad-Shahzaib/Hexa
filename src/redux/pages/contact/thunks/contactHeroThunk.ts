import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch contact hero section from backend CMS.
 */
export const fetchContactHero = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('contactHero/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('contact_hero');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch contact hero section');
  }
});
