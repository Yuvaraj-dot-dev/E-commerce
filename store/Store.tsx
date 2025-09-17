import { configureStore } from '@reduxjs/toolkit'
import { combineReducers } from 'redux'
import {
    persistStore,
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER
} from 'redux-persist'
import storage from 'redux-persist/lib/storage' // defaults to localStorage

import userReducer from './user/UserSlice'
import cartReducer from './cart/CartSlice' // if you have cart

const rootReducer = combineReducers({
    UserState: userReducer,
    CartState: cartReducer
})

const persistConfig = {
    key: 'root',
    storage,
    whitelist: ['UserState', 'CartState'] // list of slices you want to persist
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
            }
        })
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
