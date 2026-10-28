import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch projects trust metrics section from backend CMS.
 */
export const fetchProjectsTrustMetrics = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('projectsTrustMetrics/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('projects_trust_metrics');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch projects trust metrics section');
  }
});
