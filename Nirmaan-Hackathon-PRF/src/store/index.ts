import { configureStore } from '@reduxjs/toolkit';
import routePlannerReducer from './routePlannerSlice';

export const store = configureStore({
  reducer: {
    routePlanner: routePlannerReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
