import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, submitQuote, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch consultation section CMS data.
 */
export const fetchConsultationSection = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('consultationSection/fetch', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('home_consultation_form');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch consultation section');
  }
});

/**
 * Thunk to submit home consultation / BOQ quote request.
 */
export const submitHomeConsultation = createAsyncThunk<
  any,
  {
    full_name: string;
    phone: string;
    project_city?: string;
    project_type?: string;
    notes?: string;
    email?: string;
    calculated_cfm?: number;
    document?: File | null;
  },
  { rejectValue: string }
>('consultationSection/submit', async (payload, { rejectWithValue }) => {
  try {
    const data = await submitQuote({
      full_name: payload.full_name,
      phone: payload.phone,
      email: payload.email || 'lead@hex.sa',
      project_city: payload.project_city,
      project_type: payload.project_type,
      notes: payload.notes,
      calculated_cfm: payload.calculated_cfm,
      document: payload.document,
      source: 'home_consultation',
    });
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to submit consultation form');
  }
});
