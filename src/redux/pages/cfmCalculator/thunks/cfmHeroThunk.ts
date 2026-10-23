import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch CFM Calculator hero section from backend CMS.
 */
export const fetchCfmHero = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('cfmHero/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('calculator_hero');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch CFM hero section');
  }
});
