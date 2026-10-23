import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchRoofFansSection } from '../thunks/roofFansSectionThunk';

export interface RoofFansSectionState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: RoofFansSectionState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const roofFansSectionSlice = createSlice({
  name: 'roofFansSection',
  initialState,
  reducers: {
    clearRoofFansError(state) {
      state.error = null;
    },
    setRoofFansData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRoofFansSection.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchRoofFansSection.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchRoofFansSection.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch roof fans section';
      });
  },
});

export const { clearRoofFansError, setRoofFansData } = roofFansSectionSlice.actions;
export default roofFansSectionSlice.reducer;
