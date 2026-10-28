import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch contact form configuration from backend CMS.
 */
export const fetchContactFormConfig = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('contactForm/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('contact_form_config');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch contact form configuration');
  }
});
