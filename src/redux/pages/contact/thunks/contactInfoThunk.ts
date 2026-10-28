import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch contact info cards (phone, email, location, hours) from backend CMS.
 */
export const fetchContactInfoCards = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('contactInfo/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('contact_info_cards');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch contact info cards');
  }
});
