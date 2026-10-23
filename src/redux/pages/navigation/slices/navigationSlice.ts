import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { NavigationHeaderData, NavigationFooterData } from '@/lib/api';
import { fetchNavigationHeader, fetchNavigationFooter } from '../thunks/navigationThunk';

export interface NavigationState {
  header: NavigationHeaderData | null;
  footer: NavigationFooterData | null;
  headerStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  footerStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: NavigationState = {
  header: null,
  footer: null,
  headerStatus: 'idle',
  footerStatus: 'idle',
  error: null,
  lastUpdated: null,
};

export const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: {
    clearNavigationError(state) {
      state.error = null;
    },
    setHeaderData(state, action: PayloadAction<NavigationHeaderData | null>) {
      state.header = action.payload;
    },
    setFooterData(state, action: PayloadAction<NavigationFooterData | null>) {
      state.footer = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Header
      .addCase(fetchNavigationHeader.pending, (state) => {
        state.headerStatus = 'loading';
        state.error = null;
      })
      .addCase(fetchNavigationHeader.fulfilled, (state, action) => {
        state.headerStatus = 'succeeded';
        state.header = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchNavigationHeader.rejected, (state, action) => {
        state.headerStatus = 'failed';
        state.error = action.payload || 'Failed to fetch navigation header';
      })
      // Footer
      .addCase(fetchNavigationFooter.pending, (state) => {
        state.footerStatus = 'loading';
        state.error = null;
      })
      .addCase(fetchNavigationFooter.fulfilled, (state, action) => {
        state.footerStatus = 'succeeded';
        state.footer = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchNavigationFooter.rejected, (state, action) => {
        state.footerStatus = 'failed';
        state.error = action.payload || 'Failed to fetch navigation footer';
      });
  },
});

export const { clearNavigationError, setHeaderData, setFooterData } = navigationSlice.actions;
export default navigationSlice.reducer;
