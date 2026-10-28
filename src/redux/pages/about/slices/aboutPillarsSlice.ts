import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchAboutPillars } from '../thunks/aboutPillarsThunk';

export interface AboutPillarsState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: AboutPillarsState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const aboutPillarsSlice = createSlice({
  name: 'aboutPillars',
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
      .addCase(fetchAboutPillars.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchAboutPillars.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchAboutPillars.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch about pillars section';
      });
  },
});

export const { clearPillarsError, setPillarsData } = aboutPillarsSlice.actions;
export default aboutPillarsSlice.reducer;
