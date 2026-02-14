import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isError: false,
  isLoading: false,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {},
  extraReducers: (builder) => {},
});

export default profileSlice.reducer;
