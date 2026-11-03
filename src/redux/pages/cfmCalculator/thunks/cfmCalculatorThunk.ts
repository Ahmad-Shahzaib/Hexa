import { createAsyncThunk } from '@reduxjs/toolkit';
import { getPageSections, calculateCfm, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch CMS sections for CFM Calculator page.
 */
export const fetchCfmSections = createAsyncThunk<
  Record<string, PageSectionItem>,
  void,
  { rejectValue: string }
>('cfmCalculator/fetchSections', async (_, { rejectWithValue }) => {
  try {
    const sections = await getPageSections('cfm-calculator');
    return sections;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch CFM sections');
  }
});

/**
 * Thunk to calculate required CFM via the SBC 501 Mechanical Code backend calculator API.
 */
export const calculateCfmAirflow = createAsyncThunk<
  any,
  { length: number; width: number; height: number; ach: number },
  { rejectValue: string }
>('cfmCalculator/calculate', async (payload, { rejectWithValue }) => {
  try {
    const result = await calculateCfm(payload);
    if (!result) throw new Error('Calculation returned no response');
    return result;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to calculate CFM');
  }
});
