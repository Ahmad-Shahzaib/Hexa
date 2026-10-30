import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSiteSettings } from '@/lib/api';

/**
 * Thunk to fetch site-wide settings & contact configuration.
 */
export const fetchSiteSettings = createAsyncThunk<
  Record<string, any>,
  void,
  { rejectValue: string }
>('settings/fetchSettings', async (_, { rejectWithValue }) => {
  try {
    const settings = await getSiteSettings();
    return settings;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch settings');
  }
});
