import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchAboutHero } from '../thunks/aboutHeroThunk';

export interface AboutHeroState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: AboutHeroState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const aboutHeroSlice = createSlice({
  name: 'aboutHero',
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
      .addCase(fetchAboutHero.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchAboutHero.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchAboutHero.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch about hero section';
      });
  },
});

export const { clearHeroError, setHeroData } = aboutHeroSlice.actions;
export default aboutHeroSlice.reducer;
