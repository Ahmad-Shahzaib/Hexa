import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch distributor hero section from backend CMS.
 */
export const fetchDistributorHero = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('distributorHero/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('distributor_hero');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch distributor hero section');
  }
});
