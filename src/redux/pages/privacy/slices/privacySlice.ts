import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchPrivacySections } from '../thunks/privacyThunk';

export interface PrivacyState {
  sections: Record<string, PageSectionItem>;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: PrivacyState = {
  sections: {},
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const privacySlice = createSlice({
  name: 'privacy',
  initialState,
  reducers: {
    clearPrivacyError(state) {
      state.error = null;
    },
    setPrivacySections(state, action: PayloadAction<Record<string, PageSectionItem>>) {
      state.sections = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPrivacySections.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPrivacySections.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.sections = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchPrivacySections.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch privacy sections';
      });
  },
});

export const { clearPrivacyError, setPrivacySections } = privacySlice.actions;
export default privacySlice.reducer;
