import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch distributor industrial & logistics showcase section from backend CMS.
 */
export const fetchDistributorShowcase = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('distributorShowcase/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('distributor_showcase');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch distributor showcase section');
  }
});
