import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchCfmFaq } from '../thunks/cfmFaqThunk';

export interface CfmFaqState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: CfmFaqState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const cfmFaqSlice = createSlice({
  name: 'cfmFaq',
  initialState,
  reducers: {
    clearCfmFaqError(state) {
      state.error = null;
    },
    setCfmFaqData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCfmFaq.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCfmFaq.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchCfmFaq.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch CFM FAQs section';
      });
  },
});

export const { clearCfmFaqError, setCfmFaqData } = cfmFaqSlice.actions;
export default cfmFaqSlice.reducer;
