import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

import shoppingReducer from "./features/shoppingSlice";
import userProfileReducer from "./features/userProfileSlice";
import allItemsReducer from "./features/allItemsSlice";
import allOrdersReducer from "./features/allOrdersSlice";
import adsReducer from "./features/adsSlice";
import commentsReducer from "./features/commentsSlice";
import adminLoginReducer from "./features/adminSlice"
import { apiSlice } from "./features/apiSlice";

const reducers = combineReducers({
  shoppingList: shoppingReducer,
  allItems: allItemsReducer,
  userProfile: userProfileReducer,
  allOrders: allOrdersReducer,
  ads: adsReducer,
  comments: commentsReducer,
  adminLogin : adminLoginReducer ,
  [apiSlice.reducerPath]: apiSlice.reducer,
});

const persistConfig = {
  key: "root",
  storage: storage,
  whitelist: ["allItems", "shoppingList", "userProfile"],
  blacklist: ["allOrders", "adminLogin" , "comments", apiSlice.reducerPath],
  timeout: 200,
};

const persistedReducer = persistReducer(persistConfig, reducers);

export const store = configureStore({
  reducer: persistedReducer,
  devTools: process.env.NODE_ENV !== "production",
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: { warnAfter: 128 },
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        warnAfter: 128,
      },
    }).concat(apiSlice.middleware),
});

export const persistor = persistStore(store);
