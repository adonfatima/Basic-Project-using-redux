// src/app/store.ts (Redux Persist যোগ করার পর)

import { configureStore } from '@reduxjs/toolkit';
import foodReducer from '../features/food/foodSlice';
import cartReducer from '../features/cart/cartSlice';
import authReducer from '../features/auth/authSlice';

// 1. Redux Persist Import করুন
import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';
import { 
    FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER 
} from 'redux-persist'; 


// 2. Persist Configuration তৈরি করুন
const persistConfig = {
    key: 'root', // localStorage-এ এই নামে সেভ হবে
    storage,
    whitelist: ['cart', 'auth'], // শুধু cart এবং auth state সেভ হবে
};

// 3. Persist Reducer তৈরি করুন
const persistedCartReducer = persistReducer(persistConfig, cartReducer);


// 4. Store কনফিগার করুন
export const store = configureStore({
    reducer: {
        foods: foodReducer,
        cart: persistedCartReducer, // Persisted Reducer ব্যবহার করুন
        auth: authReducer,
    },
    // 5. Redux Persist middleware ইগনোর করুন 
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// 6. Persistor এক্সপোর্ট করুন
export const persistor = persistStore(store);