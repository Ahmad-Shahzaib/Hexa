import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchInternalVentilationSection } from '../thunks/internalVentilationSectionThunk';

export interface InternalVentilationSectionState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: InternalVentilationSectionState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const internalVentilationSectionSlice = createSlice({
  name: 'internalVentilationSection',
  initialState,
  reducers: {
    clearInternalVentilationError(state) {
      state.error = null;
    },
    setInternalVentilationData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInternalVentilationSection.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchInternalVentilationSection.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchInternalVentilationSection.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch internal ventilation section';
      });
  },
});

export const { clearInternalVentilationError, setInternalVentilationData } =
  internalVentilationSectionSlice.actions;

export default internalVentilationSectionSlice.reducer;
