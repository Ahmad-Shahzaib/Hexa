import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchDistributorFaq } from '../thunks/distributorFaqThunk';

export interface DistributorFaqState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: DistributorFaqState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const distributorFaqSlice = createSlice({
  name: 'distributorFaq',
  initialState,
  reducers: {
    clearDistributorFaqError(state) {
      state.error = null;
    },
    setDistributorFaqData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDistributorFaq.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDistributorFaq.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchDistributorFaq.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch distributor faqs section';
      });
  },
});

export const { clearDistributorFaqError, setDistributorFaqData } = distributorFaqSlice.actions;
export default distributorFaqSlice.reducer;
