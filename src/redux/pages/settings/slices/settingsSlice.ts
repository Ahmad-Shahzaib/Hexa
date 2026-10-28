import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchSiteSettings } from '../thunks/settingsThunk';

export interface SettingsState {
  settings: Record<string, any>;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: SettingsState = {
  settings: {},
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    clearSettingsError(state) {
      state.error = null;
    },
    setSiteSettings(state, action: PayloadAction<Record<string, any>>) {
      state.settings = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSiteSettings.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchSiteSettings.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.settings = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchSiteSettings.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch settings';
      });
  },
});

export const { clearSettingsError, setSiteSettings } = settingsSlice.actions;
export default settingsSlice.reducer;
