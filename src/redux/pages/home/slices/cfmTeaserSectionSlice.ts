import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchCfmTeaserSection, calculateHomeCfm } from '../thunks/cfmTeaserSectionThunk';

export interface CfmTeaserSectionState {
  data: PageSectionItem | null;
  dimensions: {
    length: number;
    width: number;
    height: number;
    usage: number;
  };
  calculationResult: any | null;
  calcStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: CfmTeaserSectionState = {
  data: null,
  dimensions: {
    length: 4.0,
    width: 3.5,
    height: 3.0,
    usage: 18,
  },
  calculationResult: null,
  calcStatus: 'idle',
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const cfmTeaserSectionSlice = createSlice({
  name: 'cfmTeaserSection',
  initialState,
  reducers: {
    clearCfmTeaserError(state) {
      state.error = null;
    },
    setCfmTeaserData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
    setCfmDimensions(
      state,
      action: PayloadAction<Partial<{ length: number; width: number; height: number; usage: number }>>
    ) {
      state.dimensions = { ...state.dimensions, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch section
      .addCase(fetchCfmTeaserSection.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCfmTeaserSection.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchCfmTeaserSection.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch CFM teaser section';
      })
      // Calculate
      .addCase(calculateHomeCfm.pending, (state) => {
        state.calcStatus = 'loading';
      })
      .addCase(calculateHomeCfm.fulfilled, (state, action) => {
        state.calcStatus = 'succeeded';
        state.calculationResult = action.payload;
      })
      .addCase(calculateHomeCfm.rejected, (state, action) => {
        state.calcStatus = 'failed';
      });
  },
});

export const { clearCfmTeaserError, setCfmTeaserData, setCfmDimensions } =
  cfmTeaserSectionSlice.actions;

export default cfmTeaserSectionSlice.reducer;
