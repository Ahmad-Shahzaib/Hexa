import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchDistributorSections, submitDistributorLead } from '../thunks/distributorThunk';

export interface DistributorState {
  sections: Record<string, PageSectionItem>;
  submitStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  submitMessage: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: DistributorState = {
  sections: {},
  submitStatus: 'idle',
  submitMessage: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const distributorSlice = createSlice({
  name: 'distributor',
  initialState,
  reducers: {
    resetDistributorSubmission(state) {
      state.submitStatus = 'idle';
      state.submitMessage = null;
    },
    clearDistributorError(state) {
      state.error = null;
    },
    setDistributorSections(state, action: PayloadAction<Record<string, PageSectionItem>>) {
      state.sections = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Sections
      .addCase(fetchDistributorSections.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDistributorSections.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.sections = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchDistributorSections.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch distributor sections';
      })
      // Submit lead
      .addCase(submitDistributorLead.pending, (state) => {
        state.submitStatus = 'loading';
        state.submitMessage = null;
      })
      .addCase(submitDistributorLead.fulfilled, (state, action) => {
        state.submitStatus = 'succeeded';
        state.submitMessage = action.payload?.message || 'Application submitted successfully';
      })
      .addCase(submitDistributorLead.rejected, (state, action) => {
        state.submitStatus = 'failed';
        state.submitMessage = action.payload || 'Failed to submit application';
      });
  },
});

export const { resetDistributorSubmission, clearDistributorError, setDistributorSections } =
  distributorSlice.actions;

export default distributorSlice.reducer;
