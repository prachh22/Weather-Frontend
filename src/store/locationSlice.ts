import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Location } from '@/types';

interface LocationState {
  activeLocation: Location | null;
}

const initialState: LocationState = {
  activeLocation: null,
};

const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    setActiveLocation(state, action: PayloadAction<Location>) {
      state.activeLocation = action.payload;
    },
    clearActiveLocation(state) {
      state.activeLocation = null;
    },
  },
});

export const { setActiveLocation, clearActiveLocation } = locationSlice.actions;
export default locationSlice.reducer;
