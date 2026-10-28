import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchBlogSections, fetchArticlesList, fetchArticleBySlug } from '../thunks/blogThunk';

export interface BlogState {
  sections: Record<string, PageSectionItem>;
  articles: any[];
  meta: any;
  currentArticle: any | null;
  selectedCategory: string;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: BlogState = {
  sections: {},
  articles: [],
  meta: {},
  currentArticle: null,
  selectedCategory: 'All',
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    setSelectedBlogCategory(state, action: PayloadAction<string>) {
      state.selectedCategory = action.payload;
    },
    clearCurrentArticle(state) {
      state.currentArticle = null;
    },
    clearBlogError(state) {
      state.error = null;
    },
    setBlogSections(state, action: PayloadAction<Record<string, PageSectionItem>>) {
      state.sections = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Sections
      .addCase(fetchBlogSections.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchBlogSections.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.sections = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchBlogSections.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch blog sections';
      })
      // Articles list
      .addCase(fetchArticlesList.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchArticlesList.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.articles = action.payload.data || [];
        state.meta = action.payload.meta || {};
        state.lastUpdated = Date.now();
      })
      .addCase(fetchArticlesList.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch articles';
      })
      // Single article
      .addCase(fetchArticleBySlug.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchArticleBySlug.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.currentArticle = action.payload;
      })
      .addCase(fetchArticleBySlug.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch article';
      });
  },
});

export const {
  setSelectedBlogCategory,
  clearCurrentArticle,
  clearBlogError,
  setBlogSections,
} = blogSlice.actions;

export default blogSlice.reducer;
