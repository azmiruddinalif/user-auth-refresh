import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../service/slices/userSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
  },
});
