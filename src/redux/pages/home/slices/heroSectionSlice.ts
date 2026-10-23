import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchHeroSection } from '../thunks/heroSectionThunk';

export interface HeroSectionState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: HeroSectionState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const heroSectionSlice = createSlice({
  name: 'heroSection',
  initialState,
  reducers: {
    clearHeroError(state) {
      state.error = null;
    },
    setHeroData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHeroSection.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchHeroSection.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchHeroSection.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch hero section';
      });
  },
});

export const { clearHeroError, setHeroData } = heroSectionSlice.actions;
export default heroSectionSlice.reducer;
