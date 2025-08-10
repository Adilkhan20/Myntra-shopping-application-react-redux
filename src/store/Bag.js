import { createSlice } from "@reduxjs/toolkit";

const bagSlice = createSlice({
  name: "bag",
  initialState: [],
  reducers: {
    addtobag: (state, actions) => {
      state.push(actions.payload);
    },

    removetobag: (state, actions) => {
      return state.filter((itemId) => itemId !== actions.payload);
    },
  },
});

export default bagSlice;
export const itemsBagAction = bagSlice.actions;
