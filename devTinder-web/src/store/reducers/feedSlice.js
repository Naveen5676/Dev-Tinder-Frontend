import { createSlice } from "@reduxjs/toolkit";
import { getFeed, sendConnection } from "../actions/feedAction";

const initialState = {
  isLoading: false,
  isError: false,
  error: null,
};

const feedSlice = createSlice({
  name: "feed",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // getFeed
      .addCase(getFeed.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(getFeed.fulfilled, (state) => {
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(getFeed.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.error = action.payload;
      })
      // sendConnection
      builder
      .addCase(sendConnection.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(sendConnection.fulfilled, (state) => {
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(sendConnection.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.error = action.payload;
      });
  },
});

export default feedSlice.reducer;
