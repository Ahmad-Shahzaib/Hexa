import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchPillarsSection } from '../thunks/pillarsSectionThunk';

export interface PillarsSectionState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: PillarsSectionState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const pillarsSectionSlice = createSlice({
  name: 'pillarsSection',
  initialState,
  reducers: {
    clearPillarsError(state) {
      state.error = null;
    },
    setPillarsData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPillarsSection.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPillarsSection.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchPillarsSection.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch engineering pillars section';
      });
  },
});

export const { clearPillarsError, setPillarsData } = pillarsSectionSlice.actions;
export default pillarsSectionSlice.reducer;
