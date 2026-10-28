import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch distributor onboarding roadmap (4 steps) from backend CMS.
 */
export const fetchDistributorRoadmap = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('distributorRoadmap/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('distributor_roadmap');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch distributor roadmap section');
  }
});
