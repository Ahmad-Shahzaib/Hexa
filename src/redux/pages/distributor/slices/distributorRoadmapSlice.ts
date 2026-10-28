import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchDistributorRoadmap } from '../thunks/distributorRoadmapThunk';

export interface DistributorRoadmapState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: DistributorRoadmapState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const distributorRoadmapSlice = createSlice({
  name: 'distributorRoadmap',
  initialState,
  reducers: {
    clearDistributorRoadmapError(state) {
      state.error = null;
    },
    setDistributorRoadmapData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDistributorRoadmap.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDistributorRoadmap.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchDistributorRoadmap.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch distributor roadmap section';
      });
  },
});

export const { clearDistributorRoadmapError, setDistributorRoadmapData } =
  distributorRoadmapSlice.actions;
export default distributorRoadmapSlice.reducer;
