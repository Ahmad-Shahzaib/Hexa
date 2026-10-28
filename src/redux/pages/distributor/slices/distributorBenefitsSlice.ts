import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchDistributorBenefits } from '../thunks/distributorBenefitsThunk';

export interface DistributorBenefitsState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: DistributorBenefitsState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const distributorBenefitsSlice = createSlice({
  name: 'distributorBenefits',
  initialState,
  reducers: {
    clearDistributorBenefitsError(state) {
      state.error = null;
    },
    setDistributorBenefitsData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDistributorBenefits.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDistributorBenefits.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchDistributorBenefits.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch distributor benefits section';
      });
  },
});

export const { clearDistributorBenefitsError, setDistributorBenefitsData } =
  distributorBenefitsSlice.actions;
export default distributorBenefitsSlice.reducer;
