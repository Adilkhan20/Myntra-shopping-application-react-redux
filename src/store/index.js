import { configureStore } from "@reduxjs/toolkit";
import itemSlice from "./itemStore";
import FetchSlice from "./FetchStatus";
import bagSlice from "./Bag";

const myntra = configureStore({
  reducer: {
    items: itemSlice.reducer,
    FetchStatus: FetchSlice.reducer,
    bagSlice:bagSlice.reducer
  },
});

export default myntra;
