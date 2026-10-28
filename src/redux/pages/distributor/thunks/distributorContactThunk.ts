import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch distributor partnership desk, hotline and commitments from backend CMS.
 */
export const fetchDistributorContact = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('distributorContact/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('distributor_contact');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch distributor contact section');
  }
});
