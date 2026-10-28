import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch CFM Calculator engine config / presets from backend CMS.
 */
export const fetchCfmEngine = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('cfmEngine/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('calculator_engine_config');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch CFM engine config');
  }
});
