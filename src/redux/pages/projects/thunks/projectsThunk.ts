import { createAsyncThunk } from '@reduxjs/toolkit';
import { getPageSections, getProjects, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch CMS sections for Projects page.
 */
export const fetchProjectsSections = createAsyncThunk<
  Record<string, PageSectionItem>,
  void,
  { rejectValue: string }
>('projects/fetchSections', async (_, { rejectWithValue }) => {
  try {
    const sections = await getPageSections('projects');
    return sections;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch projects sections');
  }
});

/**
 * Thunk to fetch projects list, optionally filtered by sector.
 */
export const fetchProjectsList = createAsyncThunk<
  any,
  string | undefined,
  { rejectValue: string }
>('projects/fetchList', async (sector, { rejectWithValue }) => {
  try {
    const data = await getProjects(sector);
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch projects list');
  }
});
