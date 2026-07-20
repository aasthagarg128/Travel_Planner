import { createSlice } from '@reduxjs/toolkit';
import type { Trip } from '@/types';

interface TripsState {
  selectedTrip: Trip | null;
}

const initialState: TripsState = {
  selectedTrip: null,
};

const tripsSlice = createSlice({
  name: 'trips',
  initialState,
  reducers: {
    setSelectedTrip(state, action: { payload: Trip | null }) {
      state.selectedTrip = action.payload;
    },
  },
});

export const { setSelectedTrip } = tripsSlice.actions;
export default tripsSlice.reducer;
