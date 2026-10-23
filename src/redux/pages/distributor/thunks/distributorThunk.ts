import { createAsyncThunk } from '@reduxjs/toolkit';
import { getPageSections, submitQuote, PageSectionItem } from '@/lib/api';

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
 * Thunk to submit a distributor partnership application.
 */
export const submitDistributorLead = createAsyncThunk<
  any,
  {
    full_name: string;
    company_name?: string;
    email: string;
    phone: string;
    project_city?: string;
    project_type?: string;
    required_systems?: string[];
    notes?: string;
  },
  { rejectValue: string }
>('distributor/submitLead', async (payload, { rejectWithValue }) => {
  try {
    const result = await submitQuote({
      ...payload,
      project_type: payload.project_type || 'Distributor Partnership',
    });
    if (result && result.success === false) {
      return rejectWithValue(result.message || 'Submission failed');
    }
    return result;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to submit distributor application');
  }
});
