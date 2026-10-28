import { createAsyncThunk } from '@reduxjs/toolkit';
import { getPageSections, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch CMS sections for Privacy & Legal Policy page.
 */
export const fetchPrivacySections = createAsyncThunk<
  Record<string, PageSectionItem>,
  void,
  { rejectValue: string }
>('privacy/fetchSections', async (_, { rejectWithValue }) => {
  try {
    const sections = await getPageSections('privacy');
    return sections;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch privacy sections');
  }
});
