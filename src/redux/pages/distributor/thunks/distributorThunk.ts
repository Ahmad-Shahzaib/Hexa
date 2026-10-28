import { createAsyncThunk } from '@reduxjs/toolkit';
import { getPageSections, submitDealerApplication, submitQuote, PageSectionItem, DealerApplicationPayload } from '@/lib/api';

/**
 * Thunk to fetch CMS sections for Distributor page.
 */
export const fetchDistributorSections = createAsyncThunk<
  Record<string, PageSectionItem>,
  void,
  { rejectValue: string }
>('distributor/fetchSections', async (_, { rejectWithValue }) => {
  try {
    const sections = await getPageSections('distributor');
    return sections;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch distributor sections');
  }
});

/**
 * Thunk to submit an official dealer / distributor partnership application with uploaded documents.
 */
export const submitDistributorLead = createAsyncThunk<
  any,
  DealerApplicationPayload | FormData | any,
  { rejectValue: string }
>('distributor/submitLead', async (payload, { rejectWithValue }) => {
  try {
    const result = await submitDealerApplication(payload);
    if (result && result.success === false) {
      return rejectWithValue(result.message || 'Submission failed');
    }
    return result;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to submit dealer application');
  }
});
