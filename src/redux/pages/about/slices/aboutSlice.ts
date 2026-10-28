import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchAboutSections } from '../thunks/aboutThunk';

export interface AboutState {
  sections: Record<string, PageSectionItem>;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: AboutState = {
  sections: {},
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const aboutSlice = createSlice({
  name: 'about',
  initialState,
  reducers: {
    clearAboutError(state) {
      state.error = null;
    },
    setAboutSections(state, action: PayloadAction<Record<string, PageSectionItem>>) {
      state.sections = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAboutSections.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchAboutSections.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.sections = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchAboutSections.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch about sections';
      });
  },
});

export const { clearAboutError, setAboutSections } = aboutSlice.actions;
export default aboutSlice.reducer;
