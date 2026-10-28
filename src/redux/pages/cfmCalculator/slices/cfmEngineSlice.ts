import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchCfmEngine } from '../thunks/cfmEngineThunk';

export interface CfmEngineState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: CfmEngineState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const cfmEngineSlice = createSlice({
  name: 'cfmEngine',
  initialState,
  reducers: {
    clearCfmEngineError(state) {
      state.error = null;
    },
    setCfmEngineData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCfmEngine.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCfmEngine.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchCfmEngine.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch CFM engine section';
      });
  },
});

export const { clearCfmEngineError, setCfmEngineData } = cfmEngineSlice.actions;
export default cfmEngineSlice.reducer;
