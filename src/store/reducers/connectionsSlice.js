import { createSlice } from "@reduxjs/toolkit";
import { getConnections, getRequests, postRequestReview } from "../actions/connectionsActions";

const initialState = {
  loading: false,
  error: null,
};

const connectionsSlice = createSlice({
  name: "connections",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getConnections.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getConnections.fulfilled, (state, action) => {
        state.loading = false;
        state.connections = action.payload;
      })
      .addCase(getConnections.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // getRequests
    builder
      .addCase(getRequests.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getRequests.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(getRequests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // postRequestReview
    builder
      .addCase(postRequestReview.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(postRequestReview.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(postRequestReview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default connectionsSlice.reducer;
