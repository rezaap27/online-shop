import { configureStore } from "@reduxjs/toolkit";
import storageSession from "redux-persist/es/storage/session";
import userReducer from "./features/userSlice";
import { combineReducers } from "@reduxjs/toolkit";
import { persistReducer } from "redux-persist";
import thunk from "redux-thunk";

const reducers = combineReducers({
  userState: userReducer,
});
const persistConfig = {
  key: "root",
  storage: storageSession,
  whitelist: ["userState"],
};
const persistedReducer = persistReducer(persistConfig, reducers);

export default configureStore({
  reducer: persistedReducer,
  devTools: process.env.NODE_ENV !== "production",
  middleware: [thunk],
});
