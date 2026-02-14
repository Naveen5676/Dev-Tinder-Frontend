import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api/api.service";
import {
  LOGIN_ROUTE,
  SINGUP_ROUTE,
  GET_USER_ROUTE,
  LOGOUT_ROUTE,
} from "../../services/api/routes";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials) => {
    const response = await api.post(LOGIN_ROUTE, credentials);
    return response.data;
  },
);

export const signupUser = createAsyncThunk(
  "auth/signupUser",
  async (credentials) => {
    try {
      const response = await api.post(SINGUP_ROUTE, credentials);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
);

export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
  try {
    const response = await api.post(LOGOUT_ROUTE);
    return response.data;
  } catch (error) {
    throw error;
  }
});

export const getUser = createAsyncThunk("auth/getUser", async () => {
  try {
    const response = await api.get(GET_USER_ROUTE);
    return response.data;
  } catch (error) {
    throw error;
  }
});
