import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Location } from '@/types';
import { searchLocations as searchLocationsService } from '@/services/geocodingService';
import { ApiError } from '@/services/api';

interface SearchState {
  results: Location[];
  status: 'idle' | 'loading' | 'error';
  error: string | null;
  lastQuery: string | null;
  currentRequestId: string | null;
}

const initialState: SearchState = {
  results: [],
  status: 'idle',
  error: null,
  lastQuery: null,
  currentRequestId: null,
};

export const searchLocations = createAsyncThunk(
  'search/searchLocations',
  async (query: string, { rejectWithValue, signal }) => {
    try {
      const results = await searchLocationsService(query, 5, signal);
      return { results, query };
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') throw err;
      const message =
        err instanceof ApiError
          ? err.userMessage
          : 'Could not search for locations. Please try again.';
      return rejectWithValue(message);
    }
  }
);

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    clearSearch(state) {
      state.results = [];
      state.status = 'idle';
      state.error = null;
      state.lastQuery = null;
      state.currentRequestId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchLocations.pending, (state, action) => {
        state.status = 'loading';
        state.error = null;
        state.lastQuery = action.meta.arg;
        state.currentRequestId = action.meta.requestId;
      })
      .addCase(searchLocations.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.currentRequestId) return;
        state.status = 'idle';
        state.results = action.payload.results;
        state.lastQuery = action.payload.query;
      })
      .addCase(searchLocations.rejected, (state, action) => {
        if (action.meta.aborted) return;
        if (action.meta.requestId !== state.currentRequestId) return;
        state.status = 'error';
        state.error = (action.payload as string) ?? 'An unexpected error occurred.';
      });
  },
});

export const { clearSearch } = searchSlice.actions;
export default searchSlice.reducer;
