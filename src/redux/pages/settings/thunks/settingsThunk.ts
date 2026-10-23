import { createAsyncThunk } from '@reduxjs/toolkit';

/**
 * Thunk to fetch site-wide settings & contact configuration.
 */
export const fetchSiteSettings = createAsyncThunk<
  Record<string, any>,
  void,
  { rejectValue: string }
>('settings/fetchSettings', async (_, { rejectWithValue }) => {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
    const res = await fetch(`${baseUrl}/settings`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    return json.data || {};
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch settings');
  }
});
