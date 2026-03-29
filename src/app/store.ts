import { configureStore } from "@reduxjs/toolkit";
import logsReducer from "../modules/logs/logsSlice";
import eventReducer from "../modules/event/eventSlice";
import buildingReducer from "../modules/logs/buildingSlice";

export const store = configureStore({
  reducer: {
    logs: logsReducer,
     event: eventReducer,
     building: buildingReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;