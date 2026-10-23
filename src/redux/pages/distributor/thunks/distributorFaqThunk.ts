import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch distributor partnership FAQs from backend CMS.
 */
export const fetchDistributorFaq = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('distributorFaq/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('distributor_faqs');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch distributor faqs section');
  }
});
