import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchWaterSystemsSection } from '../thunks/waterSystemsSectionThunk';

export interface WaterSystemsSectionState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: WaterSystemsSectionState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const waterSystemsSectionSlice = createSlice({
  name: 'waterSystemsSection',
  initialState,
  reducers: {
    clearWaterSystemsError(state) {
      state.error = null;
    },
    setWaterSystemsData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWaterSystemsSection.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchWaterSystemsSection.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchWaterSystemsSection.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch water systems section';
      });
  },
});

export const { clearWaterSystemsError, setWaterSystemsData } = waterSystemsSectionSlice.actions;
export default waterSystemsSectionSlice.reducer;
