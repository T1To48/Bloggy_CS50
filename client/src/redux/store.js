import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { apiServices } from "./apiServices/apiServices";
import interfaceReducer from "./stateManager/interface.slice";
export const store = configureStore({
  reducer: {
    [apiServices.reducerPath]: apiServices.reducer,
    interfaceSlice: interfaceReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiServices.middleware),
});

setupListeners(store.dispatch);
