import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./slice/cartSlice";
import storeSlice from "./slice/storeSlice";

export const store = configureStore({
  reducer: {
    cartSlice: cartSlice,
    storeSlice: storeSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
