import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchCfmCta } from '../thunks/cfmCtaThunk';

export interface CfmCtaState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: CfmCtaState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const cfmCtaSlice = createSlice({
  name: 'cfmCta',
  initialState,
  reducers: {
    clearCfmCtaError(state) {
      state.error = null;
    },
    setCfmCtaData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCfmCta.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCfmCta.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchCfmCta.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch CFM CTA section';
      });
  },
});

export const { clearCfmCtaError, setCfmCtaData } = cfmCtaSlice.actions;
export default cfmCtaSlice.reducer;
