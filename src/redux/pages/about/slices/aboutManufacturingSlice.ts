import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchAboutManufacturing } from '../thunks/aboutManufacturingThunk';

export interface AboutManufacturingState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: AboutManufacturingState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const aboutManufacturingSlice = createSlice({
  name: 'aboutManufacturing',
  initialState,
  reducers: {
    clearManufacturingError(state) {
      state.error = null;
    },
    setManufacturingData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAboutManufacturing.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchAboutManufacturing.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchAboutManufacturing.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch about manufacturing section';
      });
  },
});

export const { clearManufacturingError, setManufacturingData } = aboutManufacturingSlice.actions;
export default aboutManufacturingSlice.reducer;
