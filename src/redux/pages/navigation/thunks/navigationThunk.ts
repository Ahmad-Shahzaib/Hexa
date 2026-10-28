import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getNavigationHeader,
  getNavigationFooter,
  NavigationHeaderData,
  NavigationFooterData,
} from '@/lib/api';

/**
 * Thunk to fetch dynamic header navigation settings.
 */
export const fetchNavigationHeader = createAsyncThunk<
  NavigationHeaderData | null,
  void,
  { rejectValue: string }
>('navigation/fetchHeader', async (_, { rejectWithValue }) => {
  try {
    const data = await getNavigationHeader();
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch navigation header');
  }
});

/**
 * Thunk to fetch dynamic footer navigation settings.
 */
export const fetchNavigationFooter = createAsyncThunk<
  NavigationFooterData | null,
  void,
  { rejectValue: string }
>('navigation/fetchFooter', async (_, { rejectWithValue }) => {
  try {
    const data = await getNavigationFooter();
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch navigation footer');
  }
});
