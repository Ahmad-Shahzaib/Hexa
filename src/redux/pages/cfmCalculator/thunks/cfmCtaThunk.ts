import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch CFM Calculator CTA banner from backend CMS.
 */
export const fetchCfmCta = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('cfmCta/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('calculator_cta');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch CFM CTA section');
  }
});
