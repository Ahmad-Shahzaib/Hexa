import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchDistributorContact } from '../thunks/distributorContactThunk';

export interface DistributorContactState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: DistributorContactState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const distributorContactSlice = createSlice({
  name: 'distributorContact',
  initialState,
  reducers: {
    clearDistributorContactError(state) {
      state.error = null;
    },
    setDistributorContactData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDistributorContact.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDistributorContact.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchDistributorContact.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch distributor contact section';
      });
  },
});

export const { clearDistributorContactError, setDistributorContactData } =
  distributorContactSlice.actions;
export default distributorContactSlice.reducer;
