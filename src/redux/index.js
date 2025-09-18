import networkApi from '@/network';
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';


export const store = configureStore({
    reducer: {
        [networkApi.reducerPath]: networkApi.reducer
    },
    middleware: (getDefMiddleware) =>
      getDefMiddleware({
        serializableCheck: false,
      }).concat([networkApi.middleware]),
    devTools: process.env.NODE_ENV !== 'production',
  });
  
  setupListeners(store.dispatch);