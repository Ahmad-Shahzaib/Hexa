import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchProjectsList } from '../thunks/projectsListThunk';

export interface ProjectsListState {
  items: any[];
  bySector: Record<string, any[]>;
  selectedSector: string;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ProjectsListState = {
  items: [],
  bySector: {},
  selectedSector: 'All',
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const projectsListSlice = createSlice({
  name: 'projectsList',
  initialState,
  reducers: {
    setSelectedSector(state, action: PayloadAction<string>) {
      state.selectedSector = action.payload;
    },
    clearProjectsListError(state) {
      state.error = null;
    },
    setProjectsList(state, action: PayloadAction<any[]>) {
      state.items = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjectsList.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProjectsList.fulfilled, (state, action) => {
        state.status = 'succeeded';
        if (Array.isArray(action.payload)) {
          state.items = action.payload;
        } else if (action.payload && typeof action.payload === 'object') {
          if (Array.isArray(action.payload.data)) {
            state.items = action.payload.data;
          }
          if (action.payload.by_sector) {
            state.bySector = action.payload.by_sector;
          }
        }
        state.lastUpdated = Date.now();
      })
      .addCase(fetchProjectsList.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch reference projects';
      });
  },
});

export const {
  setSelectedSector: setListSelectedSector,
  clearProjectsListError,
  setProjectsList,
} = projectsListSlice.actions;
export default projectsListSlice.reducer;
