import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api/api.service";
import {
  CONNECTIONS_ROUTE,
  GET_REQUESTS,
  POST_REQUEST_REVIEW,
} from "../../services/api/routes";

export const getConnections = createAsyncThunk(
  "connections/getConnections",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(CONNECTIONS_ROUTE);
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const getRequests = createAsyncThunk(
  "connections/getRequests",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(GET_REQUESTS);
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const postRequestReview = createAsyncThunk(
  "connections/postRequestReview",
  async ({ status, requestId }, { rejectWithValue }) => {
    try {
      const response = await api.post(
        `${POST_REQUEST_REVIEW}/${status}/${requestId}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
