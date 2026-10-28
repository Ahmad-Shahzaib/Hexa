import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchAboutValues } from '../thunks/aboutValuesThunk';

export interface AboutValuesState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: AboutValuesState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const aboutValuesSlice = createSlice({
  name: 'aboutValues',
  initialState,
  reducers: {
    clearValuesError(state) {
      state.error = null;
    },
    setValuesData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAboutValues.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchAboutValues.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchAboutValues.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch about standards section';
      });
  },
});

export const { clearValuesError, setValuesData } = aboutValuesSlice.actions;
export default aboutValuesSlice.reducer;
