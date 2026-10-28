import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchWarrantySealSection } from '../thunks/warrantySealSectionThunk';

export interface WarrantySealSectionState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: WarrantySealSectionState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const warrantySealSectionSlice = createSlice({
  name: 'warrantySealSection',
  initialState,
  reducers: {
    clearWarrantySealError(state) {
      state.error = null;
    },
    setWarrantySealData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWarrantySealSection.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchWarrantySealSection.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchWarrantySealSection.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch warranty seal section';
      });
  },
});

export const { clearWarrantySealError, setWarrantySealData } =
  warrantySealSectionSlice.actions;

export default warrantySealSectionSlice.reducer;
