import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { StoreItems } from "../../type/types";
import axios from "axios";

export const fetchStoreItems = createAsyncThunk<StoreItems[], void>(
  "store/fetchStoreItems",
  async () => {
    const response = await axios("https://fakestoreapi.com/products");
    return response.data;
  }
);

interface StoreState {
  products: StoreItems[];
  loading: boolean;
  error: undefined | string;
}

const initialState: StoreState = {
  products: [],
  loading: false,
  error: undefined,
};

const storeSlice = createSlice({
  name: "storeSlice",
  initialState,
  reducers: {
    initStore: (state, action: PayloadAction<StoreItems[]>) => {
      state.products = action.payload;
      console.log(state.products);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStoreItems.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchStoreItems.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchStoreItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { initStore } = storeSlice.actions;
export default storeSlice.reducer;
