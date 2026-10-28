import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchDistributorShowcase } from '../thunks/distributorShowcaseThunk';

export interface DistributorShowcaseState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: DistributorShowcaseState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const distributorShowcaseSlice = createSlice({
  name: 'distributorShowcase',
  initialState,
  reducers: {
    clearDistributorShowcaseError(state) {
      state.error = null;
    },
    setDistributorShowcaseData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDistributorShowcase.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDistributorShowcase.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchDistributorShowcase.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch distributor showcase section';
      });
  },
});

export const { clearDistributorShowcaseError, setDistributorShowcaseData } =
  distributorShowcaseSlice.actions;
export default distributorShowcaseSlice.reducer;
