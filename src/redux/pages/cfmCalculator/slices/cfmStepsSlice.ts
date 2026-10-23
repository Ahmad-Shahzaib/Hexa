import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchCfmSteps } from '../thunks/cfmStepsThunk';

export interface CfmStepsState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: CfmStepsState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const cfmStepsSlice = createSlice({
  name: 'cfmSteps',
  initialState,
  reducers: {
    clearCfmStepsError(state) {
      state.error = null;
    },
    setCfmStepsData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCfmSteps.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCfmSteps.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchCfmSteps.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch CFM calculation steps section';
      });
  },
});

export const { clearCfmStepsError, setCfmStepsData } = cfmStepsSlice.actions;
export default cfmStepsSlice.reducer;
