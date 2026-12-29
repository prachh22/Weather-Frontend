import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CurrentWeather, DailyForecast, HourlyForecast } from '@/types';
import { FetchForecastParams, fetchForecast as fetchForecastService } from '@/services/weatherService';
import { ApiError } from '@/services/api';

type FetchStatus = 'idle' | 'loading' | 'error';

interface WeatherState {
  current: CurrentWeather | null;
  daily: DailyForecast[];
  hourly: HourlyForecast[];
  selectedDayIndex: number;
  status: FetchStatus;
  error: string | null;
  lastFetchParams: FetchForecastParams | null;
  currentRequestId: string | null;
  isStale: boolean;
  cachedAt: number | null;
}

const initialState: WeatherState = {
  current: null,
  daily: [],
  hourly: [],
  selectedDayIndex: 0,
  status: 'idle',
  error: null,
  lastFetchParams: null,
  currentRequestId: null,
  isStale: false,
  cachedAt: null,
};

export const fetchForecast = createAsyncThunk(
  'weather/fetchForecast',
  async (params: FetchForecastParams, { rejectWithValue, signal }) => {
    try {
      return await fetchForecastService(params, signal);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') throw err;
      const message =
        err instanceof ApiError
          ? err.userMessage
          : 'Could not load weather data. Please try again.';
      return rejectWithValue(message);
    }
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    setWeatherLoading(state) {
      state.status = 'loading';
      state.error = null;
    },
    setWeatherData(
      state,
      action: PayloadAction<{
        current: CurrentWeather;
        daily: DailyForecast[];
        hourly: HourlyForecast[];
      }>
    ) {
      state.current = action.payload.current;
      state.daily = action.payload.daily;
      state.hourly = action.payload.hourly;
      state.selectedDayIndex = 0;
      state.status = 'idle';
      state.error = null;
    },
    setWeatherError(state, action: PayloadAction<string>) {
      state.status = 'error';
      state.error = action.payload;
    },
    setSelectedDayIndex(state, action: PayloadAction<number>) {
      state.selectedDayIndex = action.payload;
    },
    clearWeather(state) {
      state.current = null;
      state.daily = [];
      state.hourly = [];
      state.selectedDayIndex = 0;
      state.status = 'idle';
      state.error = null;
      state.lastFetchParams = null;
      state.currentRequestId = null;
      state.isStale = false;
      state.cachedAt = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchForecast.pending, (state, action) => {
        state.status = 'loading';
        state.error = null;
        state.lastFetchParams = action.meta.arg;
        state.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchForecast.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.currentRequestId) return;
        state.current = action.payload.current;
        state.daily = action.payload.daily;
        state.hourly = action.payload.hourly;
        state.isStale = action.payload.isStale;
        state.cachedAt = action.payload.cachedAt;
        state.status = 'idle';
        state.error = null;
      })
      .addCase(fetchForecast.rejected, (state, action) => {
        if (action.meta.aborted) return;
        if (action.meta.requestId !== state.currentRequestId) return;
        state.status = 'error';
        state.error = (action.payload as string) ?? 'An unexpected error occurred.';
      });
  },
});

export const {
  setWeatherLoading,
  setWeatherData,
  setWeatherError,
  setSelectedDayIndex,
  clearWeather,
} = weatherSlice.actions;
export default weatherSlice.reducer;
