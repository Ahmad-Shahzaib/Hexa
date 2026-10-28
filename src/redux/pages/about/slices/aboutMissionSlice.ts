import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchAboutMission } from '../thunks/aboutMissionThunk';

export interface AboutMissionState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: AboutMissionState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const aboutMissionSlice = createSlice({
  name: 'aboutMission',
  initialState,
  reducers: {
    clearMissionError(state) {
      state.error = null;
    },
    setMissionData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAboutMission.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchAboutMission.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchAboutMission.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch about mission section';
      });
  },
});

export const { clearMissionError, setMissionData } = aboutMissionSlice.actions;
export default aboutMissionSlice.reducer;
