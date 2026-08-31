import { configureStore, combineReducers } from "@reduxjs/toolkit";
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
import { thunk } from "redux-thunk";
import storage from "redux-persist/lib/storage"; /// Uses localStorage in web
import teamsReducer from "../slices/teamsSlice";
import coachReducer from "../slices/coachSlice";
import teamDetailsReducer from "../slices/teamDetailsSlice";
import tableReducer from "../slices/tableslice";
import userReducer from "../slices/userSlice";

// Combine all reducers
const rootReducer = combineReducers({
  teamsArr: teamsReducer,
  coachArr: coachReducer,
  teamDetails: teamDetailsReducer,
  tableArr: tableReducer,
  user: userReducer,
});

// Persist configuration
const persistConfig = {
  key: "root",
  storage,
};

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Store configuration
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(thunk),
});

// Persistor
export const persistor = persistStore(store);
