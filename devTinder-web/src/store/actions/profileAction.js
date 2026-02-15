import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api/api.service";
import {
  GET_PROFILE_ROUTE,
  UPDATE_PROFILE_ROUTE,
} from "../../services/api/routes";

export const getProfile = createAsyncThunk(
  "auth/getProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(GET_PROFILE_ROUTE);
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (data, { rejectWithValue }) => {
    try {
      const response = await api.patch(UPDATE_PROFILE_ROUTE, data);
      return response.data;
    } catch (error) {
      console.log("Update profile failed caught in action:", error);
      return rejectWithValue(error);
    }
  },
);
