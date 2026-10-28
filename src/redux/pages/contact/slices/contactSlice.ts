import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchContactSections, submitContactInquiry } from '../thunks/contactThunk';

export interface ContactState {
  sections: Record<string, PageSectionItem>;
  submitStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  submitMessage: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ContactState = {
  sections: {},
  submitStatus: 'idle',
  submitMessage: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    resetContactSubmission(state) {
      state.submitStatus = 'idle';
      state.submitMessage = null;
    },
    clearContactError(state) {
      state.error = null;
    },
    setContactSections(state, action: PayloadAction<Record<string, PageSectionItem>>) {
      state.sections = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Sections
      .addCase(fetchContactSections.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchContactSections.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.sections = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchContactSections.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch contact sections';
      })
      // Submit inquiry
      .addCase(submitContactInquiry.pending, (state) => {
        state.submitStatus = 'loading';
        state.submitMessage = null;
      })
      .addCase(submitContactInquiry.fulfilled, (state, action) => {
        state.submitStatus = 'succeeded';
        state.submitMessage = action.payload?.message || 'Consultation request received';
      })
      .addCase(submitContactInquiry.rejected, (state, action) => {
        state.submitStatus = 'failed';
        state.submitMessage = action.payload || 'Failed to submit inquiry';
      });
  },
});

export const { resetContactSubmission, clearContactError, setContactSections } =
  contactSlice.actions;

export default contactSlice.reducer;
