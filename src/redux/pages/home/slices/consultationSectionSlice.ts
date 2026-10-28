import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import {
  fetchConsultationSection,
  submitHomeConsultation,
} from '../thunks/consultationSectionThunk';

export interface ConsultationSectionState {
  data: PageSectionItem | null;
  submitStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  submitMessage: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ConsultationSectionState = {
  data: null,
  submitStatus: 'idle',
  submitMessage: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const consultationSectionSlice = createSlice({
  name: 'consultationSection',
  initialState,
  reducers: {
    clearConsultationError(state) {
      state.error = null;
    },
    resetConsultationSubmitStatus(state) {
      state.submitStatus = 'idle';
      state.submitMessage = null;
    },
    setConsultationData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchConsultationSection.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchConsultationSection.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchConsultationSection.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch consultation section';
      })
      // Submit
      .addCase(submitHomeConsultation.pending, (state) => {
        state.submitStatus = 'loading';
        state.submitMessage = null;
      })
      .addCase(submitHomeConsultation.fulfilled, (state, action) => {
        state.submitStatus = 'succeeded';
        state.submitMessage = action.payload?.message || 'Consultation request submitted successfully';
      })
      .addCase(submitHomeConsultation.rejected, (state, action) => {
        state.submitStatus = 'failed';
        state.submitMessage = action.payload || 'Failed to submit consultation request';
      });
  },
});

export const {
  clearConsultationError,
  resetConsultationSubmitStatus,
  setConsultationData,
} = consultationSectionSlice.actions;

export default consultationSectionSlice.reducer;
