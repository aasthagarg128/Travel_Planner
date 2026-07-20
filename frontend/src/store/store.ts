import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import currencyReducer from './currencySlice';
import notificationsReducer from './notificationsSlice';
import tripsReducer from './tripsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    trips: tripsReducer,
    notifications: notificationsReducer,
    currency: currencyReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
