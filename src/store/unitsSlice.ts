import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UnitPreset, TemperatureUnit, WindSpeedUnit, UnitSettings } from '@/types';

function derivePreset(temp: TemperatureUnit, wind: WindSpeedUnit): UnitPreset | null {
  if (temp === 'celsius' && wind === 'kmh') return 'metric';
  if (temp === 'fahrenheit' && wind === 'mph') return 'imperial';
  return null;
}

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
      state.preset = derivePreset(action.payload, state.windSpeedUnit);
    },
    setWindSpeedUnit(state, action: PayloadAction<WindSpeedUnit>) {
      state.windSpeedUnit = action.payload;
      state.preset = derivePreset(state.temperatureUnit, action.payload);
    },
  },
});

export const { setPreset, setTemperatureUnit, setWindSpeedUnit } = unitsSlice.actions;
export default unitsSlice.reducer;
