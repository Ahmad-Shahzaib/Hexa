import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch internal ventilation solutions section.
 */
export const fetchInternalVentilationSection = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('internalVentilationSection/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('home_internal_ventilation');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch internal ventilation section');
  }
});
