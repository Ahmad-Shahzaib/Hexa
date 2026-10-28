import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchProjectsSections } from '../thunks/projectsThunk';
import { fetchProjectsList } from '../thunks/projectsListThunk';

export interface ProjectsState {
  sections: Record<string, PageSectionItem>;
  projects: any[];
  groupedBySector: Record<string, any[]>;
  selectedSector: string;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ProjectsState = {
  sections: {},
  projects: [],
  groupedBySector: {},
  selectedSector: 'All',
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    setSelectedSector(state, action: PayloadAction<string>) {
      state.selectedSector = action.payload;
    },
    clearProjectsError(state) {
      state.error = null;
    },
    setProjectsSections(state, action: PayloadAction<Record<string, PageSectionItem>>) {
      state.sections = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Sections
      .addCase(fetchProjectsSections.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProjectsSections.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.sections = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchProjectsSections.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch projects sections';
      })
      // List
      .addCase(fetchProjectsList.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProjectsList.fulfilled, (state, action) => {
        state.status = 'succeeded';
        if (Array.isArray(action.payload)) {
          state.projects = action.payload;
        } else if (action.payload && typeof action.payload === 'object') {
          state.groupedBySector = action.payload;
          state.projects = Object.values(action.payload).flat() as any[];
        }
        state.lastUpdated = Date.now();
      })
      .addCase(fetchProjectsList.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch projects';
      });
  },
});

export const { setSelectedSector, clearProjectsError, setProjectsSections } = projectsSlice.actions;
export default projectsSlice.reducer;
