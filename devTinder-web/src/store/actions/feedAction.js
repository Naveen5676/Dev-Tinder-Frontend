import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api/api.service";
import { FEED_ROUTE, POST_REQUEST_SEND } from "../../services/api/routes";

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
      const response = await api.post(
        `${POST_REQUEST_SEND}/${status}/${toUserId}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
