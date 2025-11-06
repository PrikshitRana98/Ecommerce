import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import appReducer from './slices/appSlice';
import cartReducer from './slices/cartSlice';
import persistConfig from './persistConfig';

// Combine all reducers
const rootReducer = combineReducers({
  app: appReducer,
  cart: cartReducer,
});

// Persist the root reducer with whitelist (cart)
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

