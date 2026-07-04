import popup from "./Reducer.js";
import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/es/storage";
import userslice from "./UserDetails.js";
import { combineReducers } from "@reduxjs/toolkit";
import submit_user_data from "./Savedata.js";
import delete_slice from "./UserDelete.js";
import id_setter_for_edit_list from "./EditReducer.js";
import best_employe_slice from './Employe_of_the_year.js'
const persistConfig = {
  key: "root",
  storage,
};
const rootReducer = combineReducers({
  userslice: userslice,
  popup: popup,
  submit_user_data: submit_user_data,
  delete_slice: delete_slice,
  edit_user: id_setter_for_edit_list,
  best_employe_slice:best_employe_slice
});

const persistedReducer = persistReducer(persistConfig, rootReducer);
export const Store = configureStore({
  reducer: persistedReducer,
  devTools: process.env.NODE_ENV !== "production",
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(Store);
