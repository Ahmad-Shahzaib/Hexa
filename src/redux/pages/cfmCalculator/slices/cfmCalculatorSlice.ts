import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchCfmSections, calculateCfmAirflow } from '../thunks/cfmCalculatorThunk';

export interface CfmCalculatorState {
  sections: Record<string, PageSectionItem>;
  dimensions: {
    length: number;
    width: number;
    height: number;
    ach: number;
  };
  result: any | null;
  calcStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  calcError: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: CfmCalculatorState = {
  sections: {},
  dimensions: {
    length: 6,
    width: 5,
    height: 3,
    ach: 15,
  },
  result: null,
  calcStatus: 'idle',
  calcError: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const cfmCalculatorSlice = createSlice({
  name: 'cfmCalculator',
  initialState,
  reducers: {
    setDimensions(
      state,
      action: PayloadAction<Partial<{ length: number; width: number; height: number; ach: number }>>
    ) {
      state.dimensions = { ...state.dimensions, ...action.payload };
    },
    resetCalculation(state) {
      state.result = null;
      state.calcStatus = 'idle';
      state.calcError = null;
    },
    clearCfmError(state) {
      state.error = null;
    },
    setCfmSections(state, action: PayloadAction<Record<string, PageSectionItem>>) {
      state.sections = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Sections
      .addCase(fetchCfmSections.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCfmSections.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.sections = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchCfmSections.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch CFM sections';
      })
      // Calculate CFM
      .addCase(calculateCfmAirflow.pending, (state) => {
        state.calcStatus = 'loading';
        state.calcError = null;
      })
      .addCase(calculateCfmAirflow.fulfilled, (state, action) => {
        state.calcStatus = 'succeeded';
        state.result = action.payload;
      })
      .addCase(calculateCfmAirflow.rejected, (state, action) => {
        state.calcStatus = 'failed';
        state.calcError = action.payload || 'CFM calculation failed';
      });
  },
});

export const { setDimensions, resetCalculation, clearCfmError, setCfmSections } =
  cfmCalculatorSlice.actions;

export default cfmCalculatorSlice.reducer;
