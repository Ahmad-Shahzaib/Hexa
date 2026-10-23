import { createAsyncThunk } from '@reduxjs/toolkit';
import { getSectionByKey, getProducts, PageSectionItem } from '@/lib/api';

/**
 * Thunk to fetch home featured products showcase section from CMS.
 */
export const fetchFeaturedProductsSection = createAsyncThunk<
  PageSectionItem | null,
  void,
  { rejectValue: string }
>('featuredProductsSection/fetchSection', async (_, { rejectWithValue }) => {
  try {
    const data = await getSectionByKey('home_featured_products');
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch featured products section');
  }
});

/**
 * Thunk to fetch live products list for the home products showcase.
 */
export const fetchHomeProductsList = createAsyncThunk<
  any[],
  void,
  { rejectValue: string }
>('featuredProductsSection/fetchProducts', async (_, { rejectWithValue }) => {
  try {
    const result = await getProducts();
    return result?.data || [];
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch home products');
  }
});
