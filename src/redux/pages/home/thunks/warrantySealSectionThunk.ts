import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch warranty seal and technical accreditation section.
 */
export const fetchWarrantySealSection = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('warrantySealSection/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('home_warranty_seal');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch warranty seal section');
  }
});
