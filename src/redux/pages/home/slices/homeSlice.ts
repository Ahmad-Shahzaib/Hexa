import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchHomeSections } from '../thunks/homeThunk';

export interface HomeState {
  sections: Record<string, PageSectionItem>;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: HomeState = {
  sections: {},
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    clearHomeError(state) {
      state.error = null;
    },
    setHomeSections(state, action: PayloadAction<Record<string, PageSectionItem>>) {
      state.sections = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHomeSections.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchHomeSections.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.sections = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchHomeSections.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch home sections';
      });
  },
});

export const { clearHomeError, setHomeSections } = homeSlice.actions;
export default homeSlice.reducer;
