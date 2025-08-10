import { createSlice } from "@reduxjs/toolkit";


const itemSlice = createSlice({
  name: "items",
  initialState: [],
  reducers: {
    addItem: (state,actions) => {
      return actions.payload
    },
  },
});

export default itemSlice;
export const itemsAction = itemSlice.actions;
