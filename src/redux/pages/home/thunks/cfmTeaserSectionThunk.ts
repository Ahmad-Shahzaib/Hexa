import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, calculateCfm, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch CFM calculator teaser section.
 */
export const fetchCfmTeaserSection = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('cfmTeaserSection/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('home_cfm_calculator_teaser');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch CFM teaser section');
  }
});

/**
 * Thunk to execute CFM sizing calculation from the home page teaser.
 */
export const calculateHomeCfm = createAsyncThunk<
  any,
  { length: number; width: number; height: number; ach: number },
  { rejectValue: string }
>('cfmTeaserSection/calculate', async (payload, { rejectWithValue }) => {
  try {
    const data = await calculateCfm(payload);
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to calculate CFM');
  }
});
