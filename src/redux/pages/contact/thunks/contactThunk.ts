import { createAsyncThunk } from '@reduxjs/toolkit';
import { getPageSections, submitQuote, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch CMS sections for Contact page.
 */
export const fetchContactSections = createAsyncThunk<
  Record<string, PageSectionItem>,
  void,
  { rejectValue: string }
>('contact/fetchSections', async (_, { rejectWithValue }) => {
  try {
    const sections = await getPageSections('contact');
    return sections;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch contact sections');
  }
});

/**
 * Thunk to submit an engineering consultation quote or contact inquiry.
 */
export const submitContactInquiry = createAsyncThunk<
  any,
  {
    full_name: string;
    company_name?: string;
    email: string;
    phone: string;
    project_city?: string;
    project_type?: string;
    required_systems?: string[];
    estimated_volume_m3?: number;
    calculated_cfm?: number;
    notes?: string;
    source?: string;
    document?: File | null;
  },
  { rejectValue: string }
>('contact/submitInquiry', async (payload, { rejectWithValue }) => {
  try {
    const result = await submitQuote(payload);
    if (result && result.success === false) {
      return rejectWithValue(result.message || 'Submission failed');
    }
    return result;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to submit contact inquiry');
  }
});
