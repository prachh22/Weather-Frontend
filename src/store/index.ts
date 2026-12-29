import { configureStore } from '@reduxjs/toolkit';
import locationReducer from './locationSlice';
import weatherReducer from './weatherSlice';
import unitsReducer from './unitsSlice';
import searchReducer from './searchSlice';

export const store = configureStore({
  reducer: {
    location: locationReducer,
    weather: weatherReducer,
    units: unitsReducer,
    search: searchReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
