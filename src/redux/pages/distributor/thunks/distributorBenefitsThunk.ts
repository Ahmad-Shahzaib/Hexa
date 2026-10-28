import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch distributor partnership advantages/benefits section from backend CMS.
 */
export const fetchDistributorBenefits = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('distributorBenefits/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('distributor_benefits');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch distributor benefits section');
  }
});
