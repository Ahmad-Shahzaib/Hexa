import { createAsyncThunk } from '@reduxjs/toolkit';
import { getNavigationHeader, NavigationHeaderData } from '@/lib/api';

/**
 * Thunk to fetch dynamic navigation header data for the home page navbar.
 */
export const fetchHomeNav = createAsyncThunk<
  NavigationHeaderData | null,
  void,
  { rejectValue: string }
>('homeNav/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getNavigationHeader();
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch home navigation header');
  }
});
