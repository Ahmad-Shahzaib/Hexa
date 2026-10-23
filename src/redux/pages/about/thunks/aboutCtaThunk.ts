import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch about call-to-action section from backend CMS.
 */
export const fetchAboutCta = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('aboutCta/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('about_cta');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch about CTA section');
  }
});
