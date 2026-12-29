import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UnitPreset, TemperatureUnit, WindSpeedUnit, UnitSettings } from '@/types';

const initialState: UnitSettings = {
  preset: 'metric',
  temperatureUnit: 'celsius',
  windSpeedUnit: 'kmh',
};

const unitsSlice = createSlice({
  name: 'units',
  initialState,
  reducers: {
    setPreset(state, action: PayloadAction<UnitPreset>) {
      state.preset = action.payload;
      if (action.payload === 'metric') {
        state.temperatureUnit = 'celsius';
        state.windSpeedUnit = 'kmh';
      } else {
        state.temperatureUnit = 'fahrenheit';
        state.windSpeedUnit = 'mph';
      }
    },
    setTemperatureUnit(state, action: PayloadAction<TemperatureUnit>) {
      state.temperatureUnit = action.payload;
    },
    setWindSpeedUnit(state, action: PayloadAction<WindSpeedUnit>) {
      state.windSpeedUnit = action.payload;
    },
  },
});

export const { setPreset, setTemperatureUnit, setWindSpeedUnit } = unitsSlice.actions;
export default unitsSlice.reducer;
