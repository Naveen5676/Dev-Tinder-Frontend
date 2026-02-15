import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./reducers/authSlice";
import profileReducer from "./reducers/profileSlice";
import feedReducer from "./reducers/feedSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    feed: feedReducer,
  },
});

export default store;
