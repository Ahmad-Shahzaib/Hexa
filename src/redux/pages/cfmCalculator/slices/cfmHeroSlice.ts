import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchCfmHero } from '../thunks/cfmHeroThunk';

export interface CfmHeroState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: CfmHeroState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const cfmHeroSlice = createSlice({
  name: 'cfmHero',
  initialState,
  reducers: {
    clearCfmHeroError(state) {
      state.error = null;
    },
    setCfmHeroData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCfmHero.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCfmHero.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchCfmHero.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch CFM hero section';
      });
  },
});

export const { clearCfmHeroError, setCfmHeroData } = cfmHeroSlice.actions;
export default cfmHeroSlice.reducer;
