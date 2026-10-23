import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchProjectsLandmarks } from '../thunks/projectsLandmarksThunk';

export interface ProjectsLandmarksState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ProjectsLandmarksState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const projectsLandmarksSlice = createSlice({
  name: 'projectsLandmarks',
  initialState,
  reducers: {
    clearLandmarksError(state) {
      state.error = null;
    },
    setLandmarksData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjectsLandmarks.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProjectsLandmarks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchProjectsLandmarks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch projects landmarks section';
      });
  },
});

export const { clearLandmarksError, setLandmarksData } = projectsLandmarksSlice.actions;
export default projectsLandmarksSlice.reducer;
