import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchDistributorHero } from '../thunks/distributorHeroThunk';

export interface DistributorHeroState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: DistributorHeroState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const distributorHeroSlice = createSlice({
  name: 'distributorHero',
  initialState,
  reducers: {
    clearDistributorHeroError(state) {
      state.error = null;
    },
    setDistributorHeroData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDistributorHero.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDistributorHero.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchDistributorHero.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch distributor hero section';
      });
  },
});

export const { clearDistributorHeroError, setDistributorHeroData } = distributorHeroSlice.actions;
export default distributorHeroSlice.reducer;
