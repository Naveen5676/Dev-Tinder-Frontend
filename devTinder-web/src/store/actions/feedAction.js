import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api/api.service";
import { FEED_ROUTE } from "../../services/api/routes";

export const getFeed = createAsyncThunk(
  "feed/getFeed",
  async ({ page, limit }, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `${FEED_ROUTE}?page=${page}&limit=${limit}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const sendConnection = createAsyncThunk(
  "feed/sendConnection",
  async ({ status, toUserId }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/request/send/${status}/${toUserId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
