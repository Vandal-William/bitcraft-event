import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
interface EventState {
  currentWeek: string;
}

const initialState: EventState = {
  currentWeek: new Date().toISOString(), // stocker en ISO pour éviter les problèmes de fuseau horaire
};

const eventSlice = createSlice({
  name: "event",
  initialState,
  reducers: {
    setWeek(state, action: PayloadAction<string>) {
      state.currentWeek = action.payload;
    },
    prevWeek(state) {
      const d = new Date(state.currentWeek);
      d.setDate(d.getDate() - 7);
      state.currentWeek = d.toISOString();
    },
    nextWeek(state) {
      const d = new Date(state.currentWeek);
      d.setDate(d.getDate() + 7);
      state.currentWeek = d.toISOString();
    },
  },
});

export const { setWeek, prevWeek, nextWeek } = eventSlice.actions;
export default eventSlice.reducer;