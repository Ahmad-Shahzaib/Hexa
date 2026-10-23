import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchProjectsTrustMetrics } from '../thunks/projectsTrustMetricsThunk';

export interface ProjectsTrustMetricsState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ProjectsTrustMetricsState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const projectsTrustMetricsSlice = createSlice({
  name: 'projectsTrustMetrics',
  initialState,
  reducers: {
    clearTrustMetricsError(state) {
      state.error = null;
    },
    setTrustMetricsData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjectsTrustMetrics.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProjectsTrustMetrics.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchProjectsTrustMetrics.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch projects trust metrics section';
      });
  },
});

export const { clearTrustMetricsError, setTrustMetricsData } = projectsTrustMetricsSlice.actions;
export default projectsTrustMetricsSlice.reducer;
