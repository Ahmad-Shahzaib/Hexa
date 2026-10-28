import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch kitchen hoods section.
 */
export const fetchKitchenHoodsSection = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('kitchenHoodsSection/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('home_kitchen_hoods');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch kitchen hoods section');
  }
});
