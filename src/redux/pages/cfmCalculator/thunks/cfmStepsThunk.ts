import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch CFM Calculator calculation steps / guide from backend CMS.
 */
export const fetchCfmSteps = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('cfmSteps/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('calculator_steps');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch CFM calculation steps');
  }
});
