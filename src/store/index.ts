// filepath: /Users/jyothineelakanta/Documents/grocery/GroceryMobileApp/src/store/index.ts
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Configuration for redux-persist
const persistConfig = {
  key: 'root', // The key for the persisted state in AsyncStorage
  storage: AsyncStorage,
  whitelist: ['cart'], // Only the 'cart' slice will be persisted
  // blacklist: ['someOtherReducer'] // Slices to NOT persist
};

// If you have multiple reducers, combine them first
const rootReducer = combineReducers({
  cart: cartReducer,
  // Add other reducers here if you have them
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer, // Use the persisted reducer
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for serializability check, as redux-persist uses them
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store); // Create a persistor object

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;