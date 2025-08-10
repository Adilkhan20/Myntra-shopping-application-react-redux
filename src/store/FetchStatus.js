import { createSlice } from "@reduxjs/toolkit";

const FetchSlice = createSlice({
  name: "FetchSlice",
  initialState: 
    {
      fetchDone: false,
      currentlyFetching: false,
    },

  reducers: {
    markFetchDone: (state) => {
      state.fetchDone=true
    },
    markFetching: (state) => {
     state.currentlyFetching=true
    },
    markFetchingFinished: (state) => {
      state.currentlyFetching=false
    },
  },
});

export default FetchSlice;
export const itemsFetchAction = FetchSlice.actions;
